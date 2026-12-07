import Link from "next/link";
import { ArrowDown, MessageCircle } from "lucide-react";
import { CatalogImage } from "@/components/ui/CatalogImage";
import { buildWhatsAppUrl, formatPenPrice } from "@/config/site";
import { PRODUCTS, getProductBySlug } from "@/data/products";

export function HeroSection() {
  const featuredProduct =
    getProductBySlug("bouquet-grande-maison") ?? PRODUCTS[0];
  const minPrice = Math.min(...PRODUCTS.map((product) => product.price));
  const whatsappOrderUrl = buildWhatsAppUrl(
    "Hola Maison Fleur, quiero pedir mi ramo de flores de chenille.",
  );

  return (
    <section className="bg-surface">
      <div className="max-w-[1240px] mx-auto px-5 md:px-12 py-10 md:py-20 grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-12">
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <span className="inline-block rounded-full bg-secondary-fixed text-secondary px-4 py-1.5 text-xs font-semibold tracking-wide">
            Hecho 100% a mano en chenille
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.12] text-on-surface">
            Flores eternas que guardan tus momentos
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-tertiary max-w-xl">
            Ramos y maceteros tejidos a mano con flores de chenille. No se
            marchitan, se personalizan a tu gusto y llegan listos para regalar.
          </p>

          <div className="w-full flex flex-col sm:flex-row sm:flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary-container hover:bg-primary text-on-primary px-6 py-3.5 text-sm font-semibold transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              Pedir mi ramo por WhatsApp
            </a>

            <a
              href="#catalogo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-on-surface px-6 py-3.5 text-sm font-medium transition-colors"
            >
              Explorar catálogo
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <p className="text-xs sm:text-sm font-medium text-tertiary/90">
            Desde {formatPenPrice(minPrice)} • Colores personalizables • Atención
            directa
          </p>
        </div>

        <div className="relative w-full max-w-md mx-auto md:max-w-none">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-outline-variant/70 bg-surface-container-lowest shadow-sm">
            <CatalogImage
              src={featuredProduct.defaultImage}
              alt={featuredProduct.name}
              fallbackLabel={featuredProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          <Link
            href={`/producto/${featuredProduct.slug}`}
            className="absolute bottom-4 left-4 right-4 sm:right-auto inline-flex items-center justify-center sm:justify-start gap-2 rounded-full bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant/70 px-4 py-2 text-xs font-semibold text-on-surface shadow-sm transition-colors hover:bg-surface-container-low"
          >
            <span
              className="h-2 w-2 rounded-full bg-secondary shrink-0"
              aria-hidden="true"
            />
            Edición Especial • Bouquet Grande
          </Link>
        </div>
      </div>
    </section>
  );
}
