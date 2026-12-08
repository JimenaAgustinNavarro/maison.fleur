import Link from "next/link";
import { Flower2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";

export default function NotFound() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola Maison Fleur, busco un arreglo de flores de chenille.",
  );

  return (
    <section className="bg-surface px-5 py-20 md:px-12 md:py-28">
      <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-outline-variant/50 bg-surface-container-low px-6 py-12 text-center shadow-[0_8px_30px_rgba(74,53,37,0.05)] sm:px-10 md:py-16">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-high text-primary">
          <Flower2 className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-tertiary">
          Error 404 · Atelier Chenille &amp; Petals
        </p>

        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
          No encontramos este arreglo
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-on-surface-variant sm:text-base">
          Es posible que el enlace haya cambiado o que este diseño ya no esté
          disponible. Descubre nuestras piezas artesanales en el catálogo o
          escríbenos para crear una a medida.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link
            href="/#catalogo"
            className="inline-flex items-center justify-center rounded-full bg-primary-container px-7 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Explorar catálogo
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-6 py-3 text-sm font-medium text-on-surface transition-colors hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
