# AURA Studio — Next.js + PostgreSQL (Prisma)

Versión migrada a **Next.js App Router + TypeScript + PostgreSQL** de la boutique AURA Studio.

## Estructura
- `prisma/schema.prisma`: Esquema PostgreSQL completo (`departments`, `products`, `product_variants` con SKU y stock, `product_images`, `coupons`, `orders`, `order_items`, `reviews`, `newsletter_subscribers`).
- `prisma/seed.ts`: Carga los 56 productos, variantes, imágenes, departamentos y cupón `AURA15` en PostgreSQL.
- `src/app/api/`:
  - `GET /api/products`: Catálogo filtrado desde PostgreSQL (con respaldo automático si aún no hay DB encendida).
  - `POST /api/coupons`: Validación de cupones server-side.
  - `POST /api/orders`: Creación de pedidos con cálculo exacto en centavos y descuento atómico de stock.
  - `POST /api/newsletter`: Alta de suscriptores en PostgreSQL.
- `docker-compose.yml`: Levanta PostgreSQL 16 local en un comando.

## Cómo levantar el proyecto con PostgreSQL

1. Copiá el archivo de entorno:
   ```powershell
   Copy-Item .env.example .env
   ```
   *(Si usás PostgreSQL en la nube —Neon, Supabase, Railway o Render— pegá ahí tu `DATABASE_URL`.)*

2. Si usás Docker local, levantá PostgreSQL:
   ```powershell
   docker compose up -d
   ```

3. Creá las tablas y cargá los 56 productos:
   ```powershell
   npm run db:push
   npm run db:seed
   ```

4. Iniciá la aplicación:
   ```powershell
   npm run dev
   ```
   Abrí `http://localhost:3000`.
