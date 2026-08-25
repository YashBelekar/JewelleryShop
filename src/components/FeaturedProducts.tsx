import { useShopStore } from "../store/useShopStore";
import { SectionHeading } from "./shared";
import ProductCard from "./ProductCard";
import { getProducts } from "../lib/persistence";

export function FeaturedProducts({ heading = "Featured Pieces", eyebrow = "Handpicked" }: { heading?: string; eyebrow?: string }) {
  const products = getProducts();
  const featured = products.filter((p) => p.featured).slice(0, 4);
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading eyebrow={eyebrow} title={heading} />
        {featured.length ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <p className="text-center text-stone-500">Featured pieces coming soon.</p>
        )}
      </div>
    </section>
  );
}