import { DEPARTMENTS, getCatalogProducts } from "@/lib/catalog-service";
import AuraStorefront from "@/components/AuraStorefront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { products, source } = await getCatalogProducts();

  return (
    <AuraStorefront
      initialProducts={products}
      departments={DEPARTMENTS}
      dataSource={source}
    />
  );
}
