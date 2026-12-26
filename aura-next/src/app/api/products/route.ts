import { NextResponse } from "next/server";
import { getCatalogProducts } from "@/lib/catalog-service";
import { cleanText } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dept = searchParams.get("dept") || "all";
  const subcat = searchParams.get("subcat") || "all";
  const segment = searchParams.get("segment") || "all";
  const maxPrice = Number(searchParams.get("maxPrice") || "0");
  const q = cleanText(searchParams.get("q"));

  const { products, source } = await getCatalogProducts();

  const filtered = products.filter((p) => {
    if (dept !== "all" && !p.departments.includes(dept)) return false;
    if (dept === "infantil" && segment !== "all" && p.infantSegment !== segment) return false;
    if (subcat !== "all" && p.subcategory !== subcat) return false;
    if (maxPrice > 0 && p.price > maxPrice) return false;
    if (q) {
      const hit =
        cleanText(p.name).includes(q) ||
        cleanText(p.description).includes(q) ||
        cleanText(p.subcategory).includes(q) ||
        p.colors.some((c) => cleanText(c.name).includes(q));
      if (!hit) return false;
    }
    return true;
  });

  return NextResponse.json({
    source,
    count: filtered.length,
    products: filtered
  });
}
