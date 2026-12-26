/**
 * AURA STUDIO — Adaptador de Base de Datos (Supabase / PostgreSQL REST)
 *
 * Funciona en modo híbrido:
 * - Si se configuran SUPABASE_URL y SUPABASE_ANON_KEY, lee catálogo real,
 *   guarda suscriptores de newsletter y registra pedidos en PostgreSQL.
 * - Si aún no hay credenciales, el sitio opera con el catálogo local sin romper nada.
 *
 * Para conectar tu proyecto Supabase:
 *   1. Ejecutá supabase/schema.sql y supabase/seed.sql en el SQL Editor de Supabase.
 *   2. Definí window.AURA_DB_CONFIG = { url: "https://TU-PROYECTO.supabase.co", anonKey: "TU_ANON_KEY" }
 *      o completá las constantes de abajo.
 */

(function () {
  const DEFAULT_CONFIG = {
    url: "",
    anonKey: ""
  };

  function getConfig() {
    const ext = window.AURA_DB_CONFIG || {};
    return {
      url: String(ext.url || DEFAULT_CONFIG.url || "").replace(/\/+$/, ""),
      anonKey: String(ext.anonKey || DEFAULT_CONFIG.anonKey || "").trim()
    };
  }

  function isConfigured() {
    const cfg = getConfig();
    return Boolean(cfg.url && cfg.anonKey);
  }

  async function request(path, options = {}) {
    const cfg = getConfig();
    if (!cfg.url || !cfg.anonKey) {
      throw new Error("AURA DB no está configurada.");
    }
    const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
      method: options.method || "GET",
      headers: Object.assign(
        {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${cfg.anonKey}`,
          "Content-Type": "application/json"
        },
        options.headers || {}
      ),
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`Error Supabase (${res.status}): ${detail}`);
    }
    if (res.status === 204) return null;
    return res.json();
  }

  async function fetchProducts() {
    const rows = await request(
      "products?is_active=eq.true&select=id,department_slug,infant_segment,category,subcategory,name,description,price_cents,original_price_cents,rating,reviews_count,badge_label,tag,main_image_url,product_variants(size,color_name,color_hex,stock),product_images(color_name,url,sort_order)&order=id.asc"
    );
    if (!Array.isArray(rows)) return [];

    return rows.map((row) => {
      const variants = Array.isArray(row.product_variants) ? row.product_variants : [];
      const images = Array.isArray(row.product_images) ? row.product_images : [];

      const sizes = Array.from(new Set(variants.filter((v) => v.stock > 0).map((v) => v.size)));
      const colorMap = new Map();
      variants.forEach((v) => {
        if (!colorMap.has(v.color_name)) {
          const imgMatch = images.find((im) => im.color_name === v.color_name);
          colorMap.set(v.color_name, {
            name: v.color_name,
            hex: v.color_hex,
            image: imgMatch ? imgMatch.url : row.main_image_url
          });
        }
      });

      return {
        id: row.id,
        departments: [row.department_slug],
        infantSegment: row.infant_segment,
        category: row.category,
        subcategory: row.subcategory,
        name: row.name,
        price: Math.round(row.price_cents) / 100,
        originalPrice: row.original_price_cents ? Math.round(row.original_price_cents) / 100 : null,
        rating: Number(row.rating || 5),
        reviewsCount: Number(row.reviews_count || 0),
        badgeLabel: row.badge_label,
        tag: row.tag,
        isUnisex: false,
        isDemoData: false,
        description: row.description,
        sizes: sizes.length ? sizes : ["Única"],
        colors: colorMap.size ? Array.from(colorMap.values()) : [{ name: "Único", hex: "#171513", image: row.main_image_url }],
        image: row.main_image_url
      };
    });
  }

  async function subscribeNewsletter(email) {
    const normalized = String(email || "").trim().toLowerCase();
    if (!normalized) return { ok: false };

    if (!isConfigured()) {
      try {
        const list = JSON.parse(localStorage.getItem("aura_newsletter_demo") || "[]");
        if (!list.includes(normalized)) {
          list.push(normalized);
          localStorage.setItem("aura_newsletter_demo", JSON.stringify(list));
        }
      } catch (e) {}
      return { ok: true, mode: "local" };
    }

    await request("newsletter_subscribers", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: { email: normalized, coupon_code: "AURA15" }
    });
    return { ok: true, mode: "supabase" };
  }

  async function createOrder({ items, discountPercent = 0, customerEmail = null, couponCode = null }) {
    const subtotalCents = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0);
    const discountCents = Math.round(subtotalCents * (discountPercent / 100));
    const shippingCents = subtotalCents >= 7500 ? 0 : 1200;
    const totalCents = subtotalCents - discountCents + shippingCents;

    const created = await request("orders", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: {
        customer_email: customerEmail,
        status: "pending",
        subtotal_cents: subtotalCents,
        discount_cents: discountCents,
        shipping_cents: shippingCents,
        total_cents: totalCents,
        coupon_code: couponCode
      }
    });

    const order = Array.isArray(created) ? created[0] : created;
    if (order && order.id && items.length) {
      await request("order_items", {
        method: "POST",
        headers: { Prefer: "return=minimal" },
        body: items.map((i) => ({
          order_id: order.id,
          product_id: i.id,
          size: i.size,
          color_name: i.color,
          quantity: i.quantity,
          unit_price_cents: Math.round(i.price * 100)
        }))
      });
    }
    return order;
  }

  window.AuraDB = {
    isConfigured,
    fetchProducts,
    subscribeNewsletter,
    createOrder
  };
})();
