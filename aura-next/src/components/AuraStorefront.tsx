"use client";

import { useEffect, useMemo, useState } from "react";
import CartDrawer from "@/components/CartDrawer";
import ModalsAndFooter, { type LegalTopic } from "@/components/ModalsAndFooter";
import Product360Modal from "@/components/Product360Modal";
import QuickViewModal from "@/components/QuickViewModal";
import {
  cleanText,
  FALLBACK_IMG,
  formatUSD,
  SEGMENT_LABELS,
  sortSizes,
  SUBCAT_LABELS,
  type CartItem,
  type DepartmentConfig,
  type DepartmentSlug,
  type InfantSegment,
  type Product
} from "@/lib/types";

interface AuraStorefrontProps {
  initialProducts: Product[];
  departments: Record<string, DepartmentConfig>;
  dataSource: "postgresql" | "local-fallback";
}

export default function AuraStorefront({
  initialProducts,
  departments,
  dataSource
}: AuraStorefrontProps) {
  const catalogMaxPrice = useMemo(
    () => Math.ceil(Math.max(...initialProducts.map((p) => p.price), 500) / 10) * 10,
    [initialProducts]
  );
  const catalogMinPrice = useMemo(
    () => Math.floor(Math.min(...initialProducts.map((p) => p.price), 15) / 5) * 5,
    [initialProducts]
  );

  // Estado de navegación y filtros
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [currentDept, setCurrentDept] = useState<DepartmentSlug>("mujer");
  const [currentSubcat, setCurrentSubcat] = useState("all");
  const [currentSegment, setCurrentSegment] = useState<InfantSegment>("all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(catalogMaxPrice);
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [manualGlobalScope, setManualGlobalScope] = useState(false);

  // Swatch activo por tarjeta
  const [cardImages, setCardImages] = useState<Record<number, string>>({});

  // Carrito, favoritos, modales y toasts
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [preview360Product, setPreview360Product] = useState<Product | null>(null);
  const [sizeGuideDept, setSizeGuideDept] = useState<string | null>(null);
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);

  // Hidratar carrito y favoritos desde localStorage (rehidratando precios reales)
  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("aura_cart") || "[]");
      if (Array.isArray(savedCart)) {
        const synced = savedCart
          .map((item: CartItem) => {
            const live = initialProducts.find((p) => p.id === item.id);
            return live ? { ...item, price: live.price, name: live.name, image: live.image } : null;
          })
          .filter((x): x is CartItem => x !== null);
        setCart(synced);
      }
      const savedWish = JSON.parse(localStorage.getItem("aura_wishlist") || "[]");
      if (Array.isArray(savedWish)) setWishlist(savedWish.map(Number));
      const savedDisc = Number(localStorage.getItem("aura_discount") || "0");
      if (Number.isFinite(savedDisc) && savedDisc > 0) {
        setDiscountPercent(savedDisc);
        setAppliedCouponCode("AURA15");
      }
    } catch {
      // Ignora datos corruptos de localStorage
    }
  }, [initialProducts]);

  // Persistir carrito y favoritos
  useEffect(() => {
    try {
      localStorage.setItem("aura_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem("aura_wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  // Bloqueo centralizado del scroll y tecla Escape
  useEffect(() => {
    const anyOpen = Boolean(
      isCartOpen || isWishlistOpen || quickViewProduct || preview360Product || sizeGuideDept || legalTopic
    );
    document.body.style.overflow = anyOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWishlistOpen, quickViewProduct, preview360Product, sizeGuideDept, legalTopic]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (preview360Product) setPreview360Product(null);
      else if (legalTopic) setLegalTopic(null);
      else if (sizeGuideDept) setSizeGuideDept(null);
      else if (quickViewProduct) setQuickViewProduct(null);
      else if (isCartOpen || isWishlistOpen) {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
      } else {
        setMegaMenuOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [preview360Product, legalTopic, sizeGuideDept, quickViewProduct, isCartOpen, isWishlistOpen]);

  function showToast(msg: string) {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }

  function selectDepartment(dept: DepartmentSlug, subcat = "all", segment: InfantSegment = "all") {
    setCurrentDept(dept);
    setCurrentSubcat(subcat);
    setCurrentSegment(segment);
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(catalogMaxPrice);
    setSearchQuery("");
    setManualGlobalScope(false);
    setMegaMenuOpen(false);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  }

  function resetAllFilters() {
    setCurrentSubcat("all");
    setCurrentSegment("all");
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(catalogMaxPrice);
    setSearchQuery("");
    setManualGlobalScope(false);
  }

  // Motor de filtrado puro con escape automático de búsqueda
  const normalizedQuery = cleanText(searchQuery)
    .replace(/\brelog\b/gi, "reloj")
    .replace(/\broap\b/gi, "ropa")
    .replace(/\bperufme\b/gi, "perfume");

  const matchesSearch = (p: Product) => {
    if (!normalizedQuery) return true;
    const isReloj = normalizedQuery.includes("reloj") && p.subcategory === "relojes";
    const isBilletera =
      (normalizedQuery.includes("billetera") || normalizedQuery.includes("tarjetero")) &&
      p.subcategory === "billeteras";
    const isPerfume =
      (normalizedQuery.includes("perfume") || normalizedQuery.includes("fragancia")) &&
      p.category === "fragancias";

    return (
      cleanText(p.name).includes(normalizedQuery) ||
      cleanText(p.description).includes(normalizedQuery) ||
      cleanText(p.subcategory).includes(normalizedQuery) ||
      cleanText(p.category).includes(normalizedQuery) ||
      p.colors.some((c) => cleanText(c.name).includes(normalizedQuery)) ||
      p.sizes.some((s) => cleanText(s) === normalizedQuery) ||
      isReloj ||
      isBilletera ||
      isPerfume
    );
  };

  const filterProducts = (scope: "department" | "global", skip?: "subcat" | "size" | "color") =>
    initialProducts.filter((p) => {
      if (scope === "department" && currentDept !== "all" && !p.departments.includes(currentDept)) {
        return false;
      }
      if (
        scope === "department" &&
        currentDept === "infantil" &&
        currentSegment !== "all" &&
        p.infantSegment !== currentSegment
      ) {
        return false;
      }
      if (skip !== "subcat" && currentSubcat !== "all" && p.subcategory !== currentSubcat) {
        return false;
      }
      if (skip !== "size" && selectedSizes.length > 0 && !p.sizes.some((s) => selectedSizes.includes(s))) {
        return false;
      }
      if (
        skip !== "color" &&
        selectedColors.length > 0 &&
        !p.colors.some((c) => selectedColors.includes(c.name))
      ) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (!matchesSearch(p)) return false;
      return true;
    });

  const deptHits = filterProducts("department");
  const autoEscalated =
    Boolean(normalizedQuery) &&
    currentDept !== "all" &&
    !manualGlobalScope &&
    deptHits.length === 0 &&
    filterProducts("global").length > 0;

  const effectiveScope: "department" | "global" =
    (manualGlobalScope && Boolean(normalizedQuery)) || autoEscalated ? "global" : "department";

  const filteredProducts = useMemo(() => {
    const base = filterProducts(effectiveScope);
    const featuredWeight: Record<string, number> = { bestseller: 0, new: 1, sale: 2 };
    return base.slice().sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
      const wa = a.tag && featuredWeight[a.tag] !== undefined ? featuredWeight[a.tag] : 3;
      const wb = b.tag && featuredWeight[b.tag] !== undefined ? featuredWeight[b.tag] : 3;
      return wa - wb || b.rating - a.rating;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    initialProducts,
    effectiveScope,
    currentDept,
    currentSegment,
    currentSubcat,
    selectedSizes,
    selectedColors,
    maxPrice,
    normalizedQuery,
    sortBy
  ]);

  // Facetas en cascada
  const subcatPool = filterProducts(effectiveScope, "subcat");
  const sizePool = filterProducts(effectiveScope, "size");
  const colorPool = filterProducts(effectiveScope, "color");

  const activeDeptConfig = departments[currentDept] || departments.all;
  const availableSubcats = activeDeptConfig.categories.filter(
    (c) => c.id === "all" || subcatPool.some((p) => p.subcategory === c.id)
  );
  const availableSizes = sortSizes(
    Array.from(new Set([...sizePool.flatMap((p) => p.sizes), ...selectedSizes]))
  );
  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    colorPool.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    selectedColors.forEach((name) => {
      if (!map.has(name)) {
        const found = initialProducts.find((p) => p.colors.some((c) => c.name === name));
        map.set(name, found?.colors.find((c) => c.name === name)?.hex || "#CCCCCC");
      }
    });
    return Array.from(map.entries());
  }, [colorPool, selectedColors, initialProducts]);

  // Acciones de carrito y favoritos
  function addToCart(product: Product, size: string, color: string, quantity = 1) {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === product.id && i.size === size && i.color === color);
      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + quantity };
        return copy;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          size,
          color,
          department: product.departments[0],
          quantity
        }
      ];
    });
    setIsWishlistOpen(false);
    setIsCartOpen(true);
    showToast(`Añadido: ${product.name} (${size} / ${color})`);
  }

  function updateCartQty(idx: number, delta: number) {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }

  function removeCartItem(idx: number) {
    setCart((prev) => prev.filter((_, i) => i !== idx));
  }

  function toggleWishlist(productId: number) {
    const prod = initialProducts.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (prod) {
        showToast(exists ? `Eliminado de favoritos: ${prod.name}` : `Guardado en favoritos: ${prod.name}`);
      }
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  }

  async function handleApplyCoupon(code: string) {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setDiscountPercent(0);
      setAppliedCouponCode(null);
      localStorage.setItem("aura_discount", "0");
      return { ok: true, message: "Cupón retirado." };
    }
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: trimmed })
    });
    const data = await res.json();
    if (res.ok && data.valid) {
      setDiscountPercent(data.percentOff);
      setAppliedCouponCode(data.code);
      localStorage.setItem("aura_discount", String(data.percentOff));
      showToast(`Cupón ${data.code} aplicado correctamente`);
      return { ok: true, message: data.message };
    }
    setDiscountPercent(0);
    setAppliedCouponCode(null);
    localStorage.setItem("aura_discount", "0");
    return { ok: false, message: data.message || "Código no válido." };
  }

  async function handleCheckout() {
    if (cart.length === 0) {
      showToast("Tu bolsa está vacía.");
      return;
    }
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map((i) => ({ id: i.id, size: i.size, color: i.color, quantity: i.quantity })),
        couponCode: appliedCouponCode
      })
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      setCart([]);
      setIsCartOpen(false);
      showToast(
        `Pedido ${data.orderId} confirmado (${formatUSD(data.totalCents / 100)})`
      );
    } else {
      showToast(data.error || "No pudimos procesar el pedido.");
    }
  }

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistProducts = initialProducts.filter((p) => wishlist.includes(p.id));
  const hasActiveFilters =
    currentSubcat !== "all" ||
    (currentDept === "infantil" && currentSegment !== "all") ||
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    maxPrice < catalogMaxPrice ||
    Boolean(normalizedQuery) ||
    effectiveScope === "global";

  return (
    <>
      {showAnnouncement && (
        <div className="announcement-bar">
          <div className="announcement-content">
            <span>
              <i className="fa-solid fa-award" aria-hidden="true" />{" "}
              Envíos internacionales gratuitos desde $75 USD — Garantía de autenticidad en cada prenda
            </span>
          </div>
          <button
            type="button"
            className="announcement-close"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Cerrar aviso"
          >
            &times;
          </button>
        </div>
      )}

      <header className="site-header">
        <div className="header-container">
          <div className="header-left">
            <button
              type="button"
              className="mega-menu-trigger"
              aria-expanded={megaMenuOpen}
              onClick={() => setMegaMenuOpen((o) => !o)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="12" x2="15" y2="12" />
                <line x1="3" y1="17" x2="19" y2="17" />
              </svg>
              <span>Menú</span>
            </button>

            <nav className="dept-quick-nav">
              {(["mujer", "hombre", "infantil", "all"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`dept-nav-btn ${currentDept === d ? "active" : ""}`}
                  onClick={() => selectDepartment(d)}
                >
                  {d === "all" ? "Colección" : departments[d].name}
                </button>
              ))}
            </nav>
          </div>

          <a
            href="#catalogo"
            className="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              selectDepartment("all");
            }}
          >
            <span className="logo-main">AURA</span>
            <span className="logo-sub">STUDIO</span>
          </a>

          <div className="header-right">
            <div className="search-box-wrapper">
              <input
                type="text"
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por prenda, tejido o color..."
                autoComplete="off"
              />
              <button
                type="button"
                className="search-btn"
                aria-label="Buscar"
                onClick={() => document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" })}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="20" y1="20" x2="16.65" y2="16.65" />
                </svg>
              </button>
              <button
                type="button"
                className={`search-scope-toggle ${effectiveScope === "global" ? "scope-global" : ""}`}
                onClick={() => setManualGlobalScope((v) => !v)}
              >
                {effectiveScope === "global"
                  ? "En: Toda la tienda"
                  : `En: ${activeDeptConfig.name}`}
              </button>
            </div>

            <div className="header-icon-actions">
              <button
                type="button"
                className="action-icon-btn"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsWishlistOpen((v) => !v);
                }}
                aria-label="Abrir favoritos"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                <span className="badge-count">{wishlist.length}</span>
              </button>
              <button
                type="button"
                className="action-icon-btn cart-btn-toggle"
                onClick={() => {
                  setIsWishlistOpen(false);
                  setIsCartOpen((v) => !v);
                }}
                aria-label="Abrir bolsa de compras"
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <span className="badge-count">{cartCount}</span>
              </button>
            </div>
          </div>
        </div>

        <div className={`mega-menu-dropdown ${megaMenuOpen ? "active" : ""}`}>
          <div className="mega-menu-grid">
            <div className="mega-col">
              <h4>
                <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("mujer"); }}>
                  <i className="fa-solid fa-person-dress" /> Departamento Mujer
                </a>
              </h4>
              <ul>
                {[
                  ["vestidos", "Vestidos & Lino"],
                  ["trajes", "Blazers & Sastrería"],
                  ["pantalones", "Pantalones Palazzo"],
                  ["carteras", "Carteras & Bolsos"],
                  ["collares", "Joyería Fina 18K"],
                  ["relojes", "Relojería Fina"],
                  ["perfumes", "Perfumes de Autor"]
                ].map(([id, label]) => (
                  <li key={id}>
                    <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("mujer", id); }}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mega-col">
              <h4>
                <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("hombre"); }}>
                  <i className="fa-solid fa-person" /> Departamento Hombre
                </a>
              </h4>
              <ul>
                {[
                  ["trajes", "Trajes Sastre & Smokings"],
                  ["camisas", "Camisas Lino & Pima"],
                  ["pantalones", "Pantalones Sartoriales"],
                  ["relojes", "Relojería de Precisión"],
                  ["billeteras", "Marroquinería RFID"],
                  ["accesorios", "Joyería & Accesorios"],
                  ["perfumes", "Extractos & Oud"]
                ].map(([id, label]) => (
                  <li key={id}>
                    <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("hombre", id); }}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mega-col">
              <h4>
                <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("infantil"); }}>
                  <i className="fa-solid fa-children" /> Universo Infantil
                </a>
              </h4>
              <ul>
                <li>
                  <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("infantil", "all", "bebes"); }}>
                    <strong>Bebés (0-18m)</strong>: Peleles &amp; Patucos
                  </a>
                </li>
                <li>
                  <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("infantil", "all", "ninas"); }}>
                    <strong>Niñas (2-9a)</strong>: Vestidos &amp; Mary Jane
                  </a>
                </li>
                <li>
                  <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("infantil", "all", "ninos"); }}>
                    <strong>Niños (2-9a)</strong>: Camisas &amp; Bermudas
                  </a>
                </li>
                <li>
                  <a
                    href="#guia"
                    onClick={(e) => {
                      e.preventDefault();
                      setMegaMenuOpen(false);
                      setSizeGuideDept("infantil");
                    }}
                  >
                    <i className="fa-solid fa-ruler" /> Tabla de Medidas &amp; Edades
                  </a>
                </li>
              </ul>
            </div>

            <div className="mega-col mega-featured">
              <div className="mega-featured-card">
                <img
                  src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop"
                  alt="Cápsula de lino natural"
                  loading="lazy"
                />
                <div className="mega-featured-info">
                  <span>CÁPSULA ATEMPORAL</span>
                  <h5>Lino Orgánico 2026</h5>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => selectDepartment("all")}
                  >
                    Explorar Todo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="breadcrumbs-bar">
        <div className="section-container">
          <div className="breadcrumbs-wrap">
            <a href="#catalogo" onClick={(e) => { e.preventDefault(); selectDepartment("all"); }}>
              Inicio
            </a>
            <i className="fa-solid fa-chevron-right" />
            <span className="crumb-current">
              {currentDept === "all" ? "Todas las Colecciones" : activeDeptConfig.name}
            </span>
            {currentDept === "infantil" && currentSegment !== "all" && (
              <>
                <i className="fa-solid fa-chevron-right" />
                <span className="crumb-current">{SEGMENT_LABELS[currentSegment]}</span>
              </>
            )}
            {currentSubcat !== "all" && (
              <>
                <i className="fa-solid fa-chevron-right" />
                <span className="crumb-current">{SUBCAT_LABELS[currentSubcat] || currentSubcat}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <main>
        <section className="hero-section">
          <div className="hero-split">
            <div className="hero-editorial-col">
              <div className="hero-content">
                <span className="hero-badge">{activeDeptConfig.heroBadge}</span>
                <h1 className="hero-title">{activeDeptConfig.heroTitle}</h1>
                <p className="hero-subtitle">{activeDeptConfig.heroSubtitle}</p>
                <div className="hero-buttons">
                  <a href="#catalogo" className="btn btn-primary">
                    <span>Explorar Catálogo</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </a>
                  <a href="#el-look-completo" className="btn btn-editorial-ghost">
                    Ver El Look Completo
                  </a>
                </div>
              </div>
              <div className="hero-editorial-meta">
                <span>Lino europeo</span>
                <span className="meta-sep" aria-hidden="true">/</span>
                <span>Seda lavada</span>
                <span className="meta-sep" aria-hidden="true">/</span>
                <span>Edición 2026</span>
              </div>
            </div>

            <div className="hero-media-col">
              <img
                className="hero-media-img"
                src={
                  activeDeptConfig.heroBg?.match(/url\(['"]?([^'")]+)['"]?\)/)?.[1] ||
                  activeDeptConfig.lookImage
                }
                alt={activeDeptConfig.heroTitle}
                decoding="async"
              />
              <div className="hero-media-caption">
                <span>Atelier AURA</span>
                <span>Temporada 2026</span>
              </div>
            </div>
          </div>

          <div className="hero-features-bar">
            <div className="feature-item">
              <span className="feature-svg-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
                  <line x1="16" y1="8" x2="2" y2="22" />
                </svg>
              </span>
              <div>
                <h4>Fibras Nobles</h4>
                <p>Lino europeo, seda lavada y sastrería hecha para durar</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-svg-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v10M9.5 9.5c0-1.1 1.1-2 2.5-2s2.5.9 2.5 2-1.1 2-2.5 2-2.5.9-2.5 2 1.1 2 2.5 2 2.5-.9 2.5-2" />
                </svg>
              </span>
              <div>
                <h4>Precios Transparentes en USD</h4>
                <p>Desde básicos esenciales de $22 hasta alta sastrería</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-svg-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </span>
              <div>
                <h4>Envíos Globales Gratuitos</h4>
                <p>En pedidos desde $75 USD con empaque reciclable</p>
              </div>
            </div>
          </div>
        </section>

        <section className="departments-split-section">
          <div className="section-container">
            <div className="section-header text-center">
              <span className="sub-heading">UNIVERSO AURA STUDIO</span>
              <h2 className="section-title">Elige Tu Departamento</h2>
              <p className="section-subtitle">
                Cada departamento cuenta con sus prendas exclusivas, tallas dedicadas y estilismos independientes.
              </p>
            </div>

            <div className="departments-three-col">
              {[
                {
                  slug: "mujer" as const,
                  num: "01",
                  sub: "Departamento Dama",
                  title: "Mujer",
                  desc: "Vestidos de seda lavada, sastrería femenina de corte limpio, marroquinería artesanal y joyería en oro 18K.",
                  img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop"
                },
                {
                  slug: "hombre" as const,
                  num: "02",
                  sub: "Departamento Caballero",
                  title: "Hombre",
                  desc: "Trajes sastre en lino italiano, camisas de popelín egipcio, pantalones sartoriales y relojería suiza.",
                  img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop"
                },
                {
                  slug: "infantil" as const,
                  num: "03",
                  sub: "Línea AURA Petit",
                  title: "Infantil",
                  desc: "Bebés (0-18m), Niñas y Niños en lino orgánico certificado, algodones puros y calzado respetuoso.",
                  img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800&auto=format&fit=crop"
                }
              ].map((card) => (
                <a
                  key={card.slug}
                  href="#catalogo"
                  className={`dept-card dept-${card.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    selectDepartment(card.slug);
                  }}
                >
                  <div className="dept-card-media">
                    <img src={card.img} alt={card.title} loading="lazy" />
                  </div>
                  <span className="dept-card-index" aria-hidden="true">
                    {card.num}
                  </span>
                  <div className="dept-card-overlay">
                    <span className="dept-sub">{card.sub}</span>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                    <span className="dept-card-cta">
                      Entrar a {card.title}
                      <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="catalog-section" id="catalogo">
          <div className="section-container">
            <div className="gender-nav-tabs">
              {(
                [
                  ["mujer", "fa-person-dress", "Mujer"],
                  ["hombre", "fa-person", "Hombre"],
                  ["infantil", "fa-children", "Infantil (Petit)"],
                  ["all", "fa-border-all", "Todo el Catálogo"]
                ] as const
              ).map(([slug, icon, label]) => (
                <button
                  key={slug}
                  type="button"
                  className={`gender-tab-btn ${currentDept === slug ? "active" : ""}`}
                  onClick={() => selectDepartment(slug)}
                >
                  <i className={`fa-solid ${icon}`} /> {label}
                </button>
              ))}
            </div>

            {currentDept === "infantil" && (
              <div className="infant-segment-bar">
                <span className="infant-seg-title">
                  <i className="fa-solid fa-baby" /> Segmento:
                </span>
                <div className="infant-seg-pills">
                  {(["all", "bebes", "ninas", "ninos"] as const).map((seg) => (
                    <button
                      key={seg}
                      type="button"
                      className={`infant-seg-pill ${currentSegment === seg ? "active" : ""}`}
                      onClick={() => setCurrentSegment(seg)}
                    >
                      {SEGMENT_LABELS[seg]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="catalog-header-wrap">
              <div>
                <span className="sub-heading">LA SELECCIÓN AURA</span>
                <h2 className="section-title">Prendas &amp; Accesorios</h2>
                <p className="catalog-count-label">
                  Mostrando {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "pieza" : "piezas"} en{" "}
                  {effectiveScope === "global" ? "toda la tienda" : activeDeptConfig.name}
                </p>
              </div>

              <div className="sort-wrapper">
                <label htmlFor="sortSelect">
                  <i className="fa-solid fa-arrow-down-wide-short" /> Ordenar:
                </label>
                <select
                  id="sortSelect"
                  className="styled-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Destacados de Marca</option>
                  <option value="price-asc">Precio: Más Accesibles Primero</option>
                  <option value="price-desc">Precio: Más Exclusivos Primero</option>
                  <option value="rating">Mejor Valorados</option>
                </select>
              </div>
            </div>

            <div className="faceted-filter-panel">
              <div className="facet-group subcat-facet-group">
                <span className="facet-label">
                  <i className="fa-solid fa-tag" /> Categoría:
                </span>
                <div className="subcat-pills">
                  {availableSubcats.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`subcat-pill ${currentSubcat === cat.id ? "active" : ""}`}
                      onClick={() => setCurrentSubcat(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="facet-row-secondary">
                <div className="facet-group">
                  <span className="facet-label">
                    <i className="fa-solid fa-expand" /> Tallas disponibles:
                  </span>
                  <div className="size-chips-wrap">
                    {availableSizes.map((sz) => {
                      const active = selectedSizes.includes(sz);
                      return (
                        <button
                          key={sz}
                          type="button"
                          className={`size-chip-filter ${active ? "active" : ""}`}
                          aria-pressed={active}
                          onClick={() =>
                            setSelectedSizes((prev) =>
                              prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
                            )
                          }
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="facet-group">
                  <span className="facet-label">
                    <i className="fa-solid fa-palette" /> Tonos:
                  </span>
                  <div className="color-chips-wrap">
                    {availableColors.map(([cName, cHex]) => {
                      const active = selectedColors.includes(cName);
                      return (
                        <button
                          key={cName}
                          type="button"
                          className={`color-dot-filter ${active ? "active" : ""}`}
                          style={{ backgroundColor: cHex }}
                          title={cName}
                          aria-label={`Color ${cName}`}
                          aria-pressed={active}
                          onClick={() =>
                            setSelectedColors((prev) =>
                              prev.includes(cName) ? prev.filter((c) => c !== cName) : [...prev, cName]
                            )
                          }
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="facet-group price-facet-group">
                  <span className="facet-label">
                    Precio máx: <strong>${maxPrice} USD</strong>
                  </span>
                  <input
                    type="range"
                    min={catalogMinPrice}
                    max={catalogMaxPrice}
                    step={5}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    aria-label="Precio máximo en dólares"
                  />
                </div>
              </div>

              {hasActiveFilters && (
                <div className="active-filter-chips-bar">
                  <span className="active-chips-label">
                    <i className="fa-solid fa-filter" /> Filtros aplicados:
                  </span>
                  {currentSubcat !== "all" && (
                    <span className="active-chip">
                      Categoría: {SUBCAT_LABELS[currentSubcat] || currentSubcat}
                      <button type="button" className="remove-chip-btn" onClick={() => setCurrentSubcat("all")}>
                        &times;
                      </button>
                    </span>
                  )}
                  {maxPrice < catalogMaxPrice && (
                    <span className="active-chip">
                      Precio hasta {formatUSD(maxPrice)}
                      <button type="button" className="remove-chip-btn" onClick={() => setMaxPrice(catalogMaxPrice)}>
                        &times;
                      </button>
                    </span>
                  )}
                  {selectedSizes.map((s) => (
                    <span className="active-chip" key={s}>
                      Talla: {s}
                      <button
                        type="button"
                        className="remove-chip-btn"
                        onClick={() => setSelectedSizes((prev) => prev.filter((x) => x !== s))}
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                  {selectedColors.map((c) => (
                    <span className="active-chip" key={c}>
                      Color: {c}
                      <button
                        type="button"
                        className="remove-chip-btn"
                        onClick={() => setSelectedColors((prev) => prev.filter((x) => x !== c))}
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                  {searchQuery && (
                    <span className="active-chip">
                      Búsqueda: &ldquo;{searchQuery}&rdquo;
                      <button type="button" className="remove-chip-btn" onClick={() => setSearchQuery("")}>
                        &times;
                      </button>
                    </span>
                  )}
                  <button type="button" className="clear-all-chips-btn" onClick={resetAllFilters}>
                    Limpiar Todos
                  </button>
                </div>
              )}
            </div>

            {effectiveScope === "global" && (
              <div className={`global-scope-notice ${autoEscalated ? "is-auto" : ""}`} role="status">
                <i className="fa-solid fa-circle-info" />
                <span>
                  {autoEscalated ? (
                    <>
                      No hay coincidencias de <strong>{searchQuery}</strong> en {activeDeptConfig.name}, así que
                      ampliamos la búsqueda a <strong>toda la tienda</strong>.
                    </>
                  ) : (
                    <>
                      Estás viendo resultados de <strong>toda la tienda</strong>, no solo del departamento activo.
                    </>
                  )}
                </span>
                <button type="button" className="btn-link" onClick={resetAllFilters}>
                  Volver a mi departamento
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="empty-catalog">
                <i className="fa-solid fa-shirt empty-icon" />
                <h3>No hay prendas que coincidan con estos filtros</h3>
                <p>Prueba ampliando el rango de precio o eliminando algunos filtros aplicados.</p>
                <button type="button" className="btn btn-primary" onClick={resetAllFilters}>
                  Restablecer Filtros
                </button>
              </div>
            ) : (
              <div className="products-grid" aria-live="polite">
                {filteredProducts.map((product) => {
                  const isWish = wishlist.includes(product.id);
                  const activeImg = cardImages[product.id] || product.image;
                  const deptTag = product.infantSegment
                    ? `Petit • ${SEGMENT_LABELS[product.infantSegment] || product.infantSegment}`
                    : departments[product.departments[0]]?.name || product.departments[0];

                  return (
                    <article className="product-card" key={product.id}>
                      <div className="product-image-box">
                        <img
                          src={activeImg}
                          alt={product.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMG;
                            e.currentTarget.classList.add("img-failed");
                          }}
                        />
                        <div className="product-badges">
                          {product.badgeLabel && (
                            <span className={`badge badge-tag-${product.tag || "new"}`}>
                              {product.badgeLabel}
                            </span>
                          )}
                          <span className="gender-pill-badge">{product.departments[0].toUpperCase()}</span>
                        </div>
                        <div className="card-actions">
                          <button
                            type="button"
                            className={`wishlist-btn-card ${isWish ? "active" : ""}`}
                            aria-pressed={isWish}
                            aria-label={`Guardar ${product.name} en favoritos`}
                            onClick={() => toggleWishlist(product.id)}
                          >
                            <i className={`${isWish ? "fa-solid" : "fa-regular"} fa-heart`} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="quick-view-hover-btn"
                          onClick={() => setQuickViewProduct(product)}
                        >
                          <i className="fa-regular fa-eye" /> Vista Rápida
                        </button>
                      </div>

                      <div className="product-info">
                        <div className="product-meta-header">
                          <span className="product-category">
                            {SUBCAT_LABELS[product.subcategory] || product.subcategory}
                          </span>
                          <span className="product-dept-tag">{deptTag}</span>
                        </div>
                        <h3 className="product-title">{product.name}</h3>
                        <div className="product-rating">
                          <i className="fa-solid fa-star" />
                          <strong>{product.rating}</strong>
                          <span>({product.reviewsCount})</span>
                        </div>
                        <div className="product-price-row">
                          <span className="current-price">{formatUSD(product.price)}</span>
                          {product.originalPrice && (
                            <span className="original-price">{formatUSD(product.originalPrice)}</span>
                          )}
                        </div>
                        <div className="swatches-row">
                          {product.colors.map((c) => {
                            const selected = (cardImages[product.id] || product.image) === (c.image || product.image);
                            return (
                              <button
                                key={c.name}
                                type="button"
                                className={`swatch-dot ${selected ? "active" : ""}`}
                                style={{ backgroundColor: c.hex }}
                                title={c.name}
                                aria-label={`Ver en color ${c.name}`}
                                onClick={() =>
                                  setCardImages((prev) => ({ ...prev, [product.id]: c.image || product.image }))
                                }
                              />
                            );
                          })}
                        </div>
                        <div className="card-cta-stack">
                          <button
                            type="button"
                            className="card-preview-360-btn"
                            onClick={() => setPreview360Product(product)}
                          >
                            <i className="fa-solid fa-cube" /> Vista Previa 360°
                          </button>
                          <button
                            type="button"
                            className="card-add-cart-btn"
                            onClick={() => setQuickViewProduct(product)}
                          >
                            <i className="fa-solid fa-bag-shopping" /> Elegir Talla &amp; Bolsa
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section className="shop-the-look-section" id="el-look-completo">
          <div className="section-container">
            <div className="look-wrapper">
              <div className="look-image-container">
                <img
                  src={activeDeptConfig.lookImage}
                  alt={activeDeptConfig.lookTitle}
                  className="look-hero-img"
                />
                {activeDeptConfig.lookHotspots.map((spot) => {
                  const prod = initialProducts.find((p) => p.id === spot.productId);
                  if (!prod) return null;
                  const leftVal = parseFloat(spot.left);
                  const alignClass = leftVal <= 28 ? "align-left" : leftVal >= 68 ? "align-right" : "";
                  return (
                    <div
                      className="hotspot"
                      key={spot.productId}
                      style={{ top: spot.top, left: spot.left }}
                    >
                      <button
                        type="button"
                        className="hotspot-dot"
                        aria-label={`Ver ${prod.name}`}
                        onClick={() => setQuickViewProduct(prod)}
                      />
                      <div className={`hotspot-popover ${alignClass}`}>
                        <img src={prod.image} alt={prod.name} />
                        <div className="popover-details">
                          <h4>{prod.name}</h4>
                          <p className="popover-price">{formatUSD(prod.price)}</p>
                          <button
                            type="button"
                            className="btn-micro"
                            onClick={() => setQuickViewProduct(prod)}
                          >
                            Ver Ficha &amp; Añadir
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="look-text-info">
                <span className="sub-heading">ESTILISMO SINCRONIZADO</span>
                <h2 className="section-title">{activeDeptConfig.lookTitle}</h2>
                <p className="look-desc">{activeDeptConfig.lookDesc}</p>
                <div className="look-items-list">
                  {activeDeptConfig.lookHotspots.map((spot) => {
                    const prod = initialProducts.find((p) => p.id === spot.productId);
                    if (!prod) return null;
                    return (
                      <div className="look-list-card" key={prod.id}>
                        <img src={prod.image} alt={prod.name} loading="lazy" />
                        <div className="look-item-desc">
                          <h5>{prod.name}</h5>
                          <span className="price">{formatUSD(prod.price)}</span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline"
                          onClick={() => setQuickViewProduct(prod)}
                        >
                          Elegir Talla
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ModalsAndFooter
          sizeGuideDept={sizeGuideDept}
          legalTopic={legalTopic}
          onCloseSizeGuide={() => setSizeGuideDept(null)}
          onCloseLegal={() => setLegalTopic(null)}
          onSelectDept={(d) => selectDepartment(d)}
          onOpenSizeGuide={(d) => setSizeGuideDept(d)}
          onOpenWishlist={() => {
            setIsCartOpen(false);
            setIsWishlistOpen(true);
          }}
          onOpenLegal={(topic) => setLegalTopic(topic)}
          onShowToast={showToast}
        />
      </main>

      <CartDrawer
        isCartOpen={isCartOpen}
        isWishlistOpen={isWishlistOpen}
        cart={cart}
        wishlistProducts={wishlistProducts}
        discountPercent={discountPercent}
        appliedCouponCode={appliedCouponCode}
        onCloseAll={() => {
          setIsCartOpen(false);
          setIsWishlistOpen(false);
        }}
        onUpdateQty={updateCartQty}
        onRemoveCartItem={removeCartItem}
        onToggleWishlist={toggleWishlist}
        onOpenQuickView={(p) => setQuickViewProduct(p)}
        onApplyCoupon={handleApplyCoupon}
        onCheckout={handleCheckout}
      />

      <QuickViewModal
        product={quickViewProduct}
        allProducts={initialProducts}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
        onOpenSizeGuide={(d) => setSizeGuideDept(d)}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      <Product360Modal
        product={preview360Product}
        onClose={() => setPreview360Product(null)}
        onOpenQuickView={(p) => setQuickViewProduct(p)}
      />

      <div className="toast-container">
        {toasts.map((t) => (
          <div className="toast" key={t.id} role="status">
            <i className="fa-solid fa-check" /> <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </>
  );
}
