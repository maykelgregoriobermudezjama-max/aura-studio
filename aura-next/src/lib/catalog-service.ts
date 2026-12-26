import catalogData from "@/data/catalog.json";
import { prisma } from "@/lib/prisma";
import type { DepartmentConfig, Product } from "@/lib/types";

export const DEPARTMENTS: Record<string, DepartmentConfig> =
  catalogData.departments as Record<string, DepartmentConfig>;

export const LOCAL_PRODUCTS: Product[] = catalogData.products as Product[];

export interface CatalogResult {
  products: Product[];
  source: "postgresql" | "local-fallback";
}

export async function getCatalogProducts(): Promise<CatalogResult> {
  if (!prisma) {
    return { products: LOCAL_PRODUCTS, source: "local-fallback" };
  }

  try {
    const rows = await prisma.product.findMany({
      where: { isActive: true },
      include: {
        variants: true,
        images: { orderBy: { sortOrder: "asc" } }
      },
      orderBy: { id: "asc" }
    });

    if (rows.length === 0) {
      return { products: LOCAL_PRODUCTS, source: "local-fallback" };
    }

    const mapped: Product[] = rows.map((row) => {
      const sizes = Array.from(
        new Set(row.variants.filter((v) => v.stock > 0).map((v) => v.size))
      );

      const colorMap = new Map<string, { name: string; hex: string; image: string }>();
      for (const v of row.variants) {
        if (!colorMap.has(v.colorName)) {
          const img = row.images.find((im) => im.colorName === v.colorName);
          colorMap.set(v.colorName, {
            name: v.colorName,
            hex: v.colorHex,
            image: img?.url || row.mainImageUrl
          });
        }
      }

      return {
        id: row.id,
        departments: [row.departmentSlug],
        infantSegment: row.infantSegment,
        category: row.category,
        subcategory: row.subcategory,
        name: row.name,
        price: row.priceCents / 100,
        originalPrice: row.originalPriceCents ? row.originalPriceCents / 100 : null,
        rating: row.rating,
        reviewsCount: row.reviewsCount,
        badgeLabel: row.badgeLabel,
        tag: row.tag,
        description: row.description,
        sizes: sizes.length > 0 ? sizes : ["Única"],
        colors:
          colorMap.size > 0
            ? Array.from(colorMap.values())
            : [{ name: "Único", hex: "#171513", image: row.mainImageUrl }],
        image: row.mainImageUrl
      };
    });

    return { products: mapped, source: "postgresql" };
  } catch (err) {
    console.warn("AURA Studio: PostgreSQL no disponible, usando catálogo local.", err);
    return { products: LOCAL_PRODUCTS, source: "local-fallback" };
  }
}
