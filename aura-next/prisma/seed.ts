import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const catalogPath = path.join(process.cwd(), "src", "data", "catalog.json");
  const raw = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  const { products, departments } = raw;

  console.log(`Cargando seed de AURA Studio en PostgreSQL (${products.length} productos)...`);

  // 1. Cupón inicial
  await prisma.coupon.upsert({
    where: { code: "AURA15" },
    update: { percentOff: 15, isActive: true },
    create: { code: "AURA15", percentOff: 15, minSubtotalCents: 0, isActive: true }
  });

  // 2. Departamentos
  for (const slug of ["mujer", "hombre", "infantil"] as const) {
    const cfg = departments[slug];
    const heroMatch = String(cfg.heroBg || "").match(/url\('([^']+)'\)/);
    const heroImageUrl = heroMatch ? heroMatch[1] : cfg.lookImage;

    await prisma.department.upsert({
      where: { slug },
      update: {
        name: cfg.name,
        heroBadge: cfg.heroBadge,
        heroTitle: cfg.heroTitle,
        heroSubtitle: cfg.heroSubtitle,
        heroImageUrl,
        lookTitle: cfg.lookTitle,
        lookDescription: cfg.lookDesc,
        lookImageUrl: cfg.lookImage
      },
      create: {
        slug,
        name: cfg.name,
        heroBadge: cfg.heroBadge,
        heroTitle: cfg.heroTitle,
        heroSubtitle: cfg.heroSubtitle,
        heroImageUrl,
        lookTitle: cfg.lookTitle,
        lookDescription: cfg.lookDesc,
        lookImageUrl: cfg.lookImage
      }
    });
  }

  // 3. Productos, imágenes y variantes SKU
  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {
        departmentSlug: p.departments[0],
        infantSegment: p.infantSegment,
        category: p.category,
        subcategory: p.subcategory,
        name: p.name,
        description: p.description,
        priceCents: Math.round(p.price * 100),
        originalPriceCents: p.originalPrice ? Math.round(p.originalPrice * 100) : null,
        rating: p.rating,
        reviewsCount: p.reviewsCount,
        badgeLabel: p.badgeLabel,
        tag: p.tag,
        mainImageUrl: p.image,
        isActive: true
      },
      create: {
        id: p.id,
        departmentSlug: p.departments[0],
        infantSegment: p.infantSegment,
        category: p.category,
        subcategory: p.subcategory,
        name: p.name,
        description: p.description,
        priceCents: Math.round(p.price * 100),
        originalPriceCents: p.originalPrice ? Math.round(p.originalPrice * 100) : null,
        rating: p.rating,
        reviewsCount: p.reviewsCount,
        badgeLabel: p.badgeLabel,
        tag: p.tag,
        mainImageUrl: p.image,
        isActive: true
      }
    });

    await prisma.productImage.deleteMany({ where: { productId: p.id } });
    for (let i = 0; i < p.colors.length; i++) {
      const c = p.colors[i];
      await prisma.productImage.create({
        data: {
          productId: p.id,
          colorName: c.name,
          url: c.image || p.image,
          sortOrder: i
        }
      });

      for (const sz of p.sizes) {
        const sku = `AURA-${p.id}-${String(sz).replace(/[^A-Za-z0-9]/g, "").toUpperCase()}-${String(c.name)
          .replace(/[^A-Za-z0-9]/g, "")
          .slice(0, 6)
          .toUpperCase()}`;

        await prisma.productVariant.upsert({
          where: { sku },
          update: { colorHex: c.hex },
          create: {
            productId: p.id,
            sku,
            size: sz,
            colorName: c.name,
            colorHex: c.hex,
            stock: 15
          }
        });
      }
    }
  }

  console.log("Seed PostgreSQL completado correctamente.");
}

main()
  .catch((e) => {
    console.error("Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
