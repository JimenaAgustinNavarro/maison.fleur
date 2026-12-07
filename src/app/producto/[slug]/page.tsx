import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import { ProductTabs } from "@/components/product/ProductTabs";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { SITE_CONFIG } from "@/config/site";
import { CATALOG_FILTERS } from "@/data/content";
import { getProductBySlug, PRODUCTS } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: `Producto no encontrado | ${SITE_CONFIG.name}`,
      description: SITE_CONFIG.tagline,
    };
  }

  return {
    title: `${product.name} | ${SITE_CONFIG.name}`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categoryLabel =
    CATALOG_FILTERS.find((item) => item.id === product.category)?.label ??
    product.category;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-6 sm:px-8 md:pb-12 md:pt-10">
      {/* Navegación superior */}
      <div className="mb-6 md:mb-8">
        <Link
          href="/#catalogo"
          className="inline-flex items-center gap-2 rounded-full border border-outline-variant/60 bg-surface-container-lowest px-4 py-2 text-xs font-medium text-on-surface transition-colors hover:bg-surface-container-low md:hidden"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Volver al catálogo</span>
        </Link>

        <nav
          aria-label="Ruta de navegación"
          className="hidden items-center gap-2 text-xs text-on-surface-variant md:flex"
        >
          <Link href="/" className="transition-colors hover:text-primary">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href="/#catalogo"
            className="transition-colors hover:text-primary"
          >
            Catálogo
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href={`/#catalogo`}
            className="transition-colors hover:text-primary"
          >
            {categoryLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-on-surface">{product.name}</span>
        </nav>
      </div>

      <ProductDetailView product={product} />
      <ProductTabs product={product} />
      <RelatedProducts product={product} />
    </main>
  );
}
