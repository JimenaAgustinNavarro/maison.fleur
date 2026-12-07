import { MessageCircle } from "lucide-react";
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatPenPrice,
} from "@/config/site";

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] bg-surface text-on-surface flex items-center justify-center px-6 py-16">
      <section className="w-full max-w-xl rounded-2xl bg-surface-container-low border border-outline-variant p-8 sm:p-10 text-center space-y-6">
        <span className="inline-block rounded-full bg-secondary-fixed text-on-secondary-fixed px-4 py-1 text-xs font-semibold tracking-wide uppercase">
          Atelier Chenille &amp; Petals
        </span>

        <div className="space-y-3">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-on-surface">
            {SITE_CONFIG.name}
          </h1>
          <p className="font-serif italic text-lg text-secondary">
            {SITE_CONFIG.tagline}
          </p>
        </div>

        <p className="text-sm text-on-surface-variant">
          Ramos y maceteros artesanales desde {formatPenPrice(45)} · Pedidos al{" "}
          <span className="font-medium text-on-surface">
            {SITE_CONFIG.whatsappDisplay}
          </span>
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary-container"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Consultar por WhatsApp
          </a>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-outline bg-surface-container-lowest px-5 py-3 text-sm font-medium text-on-surface transition-colors hover:bg-surface-container"
          >
            {SITE_CONFIG.instagramHandle}
          </a>
        </div>
      </section>
    </div>
  );
}
