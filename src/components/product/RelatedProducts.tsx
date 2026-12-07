import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CatalogImage } from "@/components/ui/CatalogImage";
import { formatPenPrice } from "@/config/site";
import { getRelatedProducts } from "@/data/products";
import type { Product } from "@/types/catalog";

interface RelatedProductsProps {
  product: Product;
}

export function RelatedProducts({ product }: RelatedProductsProps) {
  const relatedItems = getRelatedProducts(product).slice(0, 3);

  if (relatedItems.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-products-heading"
      className="mt-16 border-t border-outline-variant/40 pt-12"
    >
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Sugerencias del atelier
          </p>
          <h2
            id="related-products-heading"
            className="mt-1 font-serif text-2xl font-semibold text-on-surface sm:text-3xl"
          >
            También te puede encantar
          </h2>
        </div>
        <Link
          href="/#catalogo"
          className="hidden items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-container sm:inline-flex"
        >
          <span>Ver catálogo</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {relatedItems.map((item) => (
          <Link
            key={item.slug}
            href={`/producto/${item.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-outline-variant/40 bg-surface-container-lowest transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low">
              <CatalogImage
                src={item.defaultImage}
                alt={item.name}
                fallbackLabel={item.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-2 p-4">
              <h3 className="font-serif text-lg font-semibold text-on-surface group-hover:text-primary">
                {item.name}
              </h3>
              <p className="text-sm font-semibold text-primary">
                {formatPenPrice(item.price)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
