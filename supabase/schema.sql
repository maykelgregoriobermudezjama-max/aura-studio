-- =========================================================================
-- AURA STUDIO — Esquema de Base de Datos Relacional (PostgreSQL / Supabase)
-- Precios almacenados en centavos (INTEGER) para evitar errores de redondeo.
-- =========================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Departamentos (Mujer, Hombre, Infantil)
CREATE TABLE IF NOT EXISTS departments (
  slug TEXT PRIMARY KEY CHECK (slug IN ('mujer', 'hombre', 'infantil')),
  name TEXT NOT NULL,
  hero_badge TEXT NOT NULL,
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT NOT NULL,
  hero_image_url TEXT NOT NULL,
  look_title TEXT NOT NULL,
  look_description TEXT NOT NULL,
  look_image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Productos
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY,
  department_slug TEXT NOT NULL REFERENCES departments(slug) ON UPDATE CASCADE,
  infant_segment TEXT CHECK (infant_segment IS NULL OR infant_segment IN ('bebes', 'ninas', 'ninos')),
  category TEXT NOT NULL,
  subcategory TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents > 0),
  original_price_cents INTEGER CHECK (original_price_cents IS NULL OR original_price_cents >= price_cents),
  rating NUMERIC(2,1) NOT NULL DEFAULT 5.0 CHECK (rating >= 0 AND rating <= 5),
  reviews_count INTEGER NOT NULL DEFAULT 0 CHECK (reviews_count >= 0),
  badge_label TEXT,
  tag TEXT CHECK (tag IS NULL OR tag IN ('bestseller', 'new', 'sale')),
  main_image_url TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Variantes por SKU (Talla + Color + Stock real)
CREATE TABLE IF NOT EXISTS product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku TEXT NOT NULL UNIQUE,
  size TEXT NOT NULL,
  color_name TEXT NOT NULL,
  color_hex TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 15 CHECK (stock >= 0),
  UNIQUE (product_id, size, color_name)
);

-- 4. Galería de imágenes por producto y color
CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  color_name TEXT NOT NULL,
  url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 5. Cupones de descuento
CREATE TABLE IF NOT EXISTS coupons (
  code TEXT PRIMARY KEY,
  percent_off INTEGER NOT NULL CHECK (percent_off > 0 AND percent_off <= 90),
  min_subtotal_cents INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Pedidos
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_email TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'delivered', 'cancelled')),
  subtotal_cents INTEGER NOT NULL CHECK (subtotal_cents >= 0),
  discount_cents INTEGER NOT NULL DEFAULT 0 CHECK (discount_cents >= 0),
  shipping_cents INTEGER NOT NULL DEFAULT 0 CHECK (shipping_cents >= 0),
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  coupon_code TEXT REFERENCES coupons(code),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Ítems del pedido
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  size TEXT NOT NULL,
  color_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents > 0)
);

-- 8. Reseñas de clientes
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  verified_purchase BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Suscriptores de Newsletter
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  coupon_code TEXT DEFAULT 'AURA15',
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para filtrado facetado rápido
CREATE INDEX IF NOT EXISTS idx_products_dept_subcat ON products (department_slug, subcategory) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_infant_seg ON products (infant_segment) WHERE department_slug = 'infantil';
CREATE INDEX IF NOT EXISTS idx_products_price ON products (price_cents) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_variants_product ON product_variants (product_id);
CREATE INDEX IF NOT EXISTS idx_images_product ON product_images (product_id);

-- =========================================================================
-- Seguridad Row Level Security (RLS) para Supabase
-- =========================================================================
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Lectura pública del catálogo activo y reseñas
CREATE POLICY "Catalogo publico departamentos" ON departments FOR SELECT USING (true);
CREATE POLICY "Catalogo publico productos" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Catalogo publico variantes" ON product_variants FOR SELECT USING (true);
CREATE POLICY "Catalogo publico imagenes" ON product_images FOR SELECT USING (true);
CREATE POLICY "Resenas publicas" ON reviews FOR SELECT USING (true);
CREATE POLICY "Cupones activos consultables" ON coupons FOR SELECT USING (is_active = true);

-- Inserción controlada para newsletter y pedidos desde tienda
CREATE POLICY "Alta publica newsletter" ON newsletter_subscribers FOR INSERT WITH CHECK (true);
CREATE POLICY "Crear pedido cliente" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Crear items de pedido" ON order_items FOR INSERT WITH CHECK (true);
