import Link from "next/link";
import { Camera, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const FOOTER_LINKS = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#beneficios", label: "Beneficios" },
  { href: "/#como-pedir", label: "Cómo pedir" },
  { href: "/#preguntas-frecuentes", label: "Preguntas frecuentes" },
] as const;

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="bg-surface-container-low border-t border-surface-container-high/60">
      <div className="max-w-[1240px] mx-auto px-5 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="space-y-2.5">
            <p className="font-serif text-xl font-semibold text-on-surface">
              {SITE_CONFIG.name}
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-xs text-on-surface-variant/90">
              Artesanía floral en chenille hecha a mano en Perú.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-on-surface">
              Navegación rápida
            </h2>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-on-surface">
              Contacto directo
            </h2>
            <ul className="space-y-2.5 flex flex-col items-center md:items-start">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                >
                  <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-surface-container-high/60 text-center">
          <p className="text-xs text-on-surface-variant">
            © 2026 Maison Fleur. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
