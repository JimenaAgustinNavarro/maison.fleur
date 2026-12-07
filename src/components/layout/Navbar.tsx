"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flower2, Menu, MessageCircle, X } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const NAV_LINKS = [
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#beneficios", label: "Beneficios" },
  { href: "/#como-pedir", label: "Cómo pedir" },
  { href: "/#preguntas-frecuentes", label: "Preguntas frecuentes" },
] as const;

export function Navbar() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(74,53,37,0.04)] border-b border-surface-container-high/50">
      <div className="max-w-[1240px] mx-auto px-5 md:px-12 h-16 md:h-20 flex items-center justify-between gap-3">
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-1"
        >
          <span className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-surface-container-high text-primary flex items-center justify-center">
            {logoFailed ? (
              <Flower2 className="w-5 h-5" aria-hidden="true" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/images/logo-maison-fleur.png"
                alt={SITE_CONFIG.name}
                className="w-full h-full object-cover"
                onError={() => setLogoFailed(true)}
              />
            )}
          </span>
          <span className="font-serif text-xl md:text-2xl font-semibold text-on-surface whitespace-nowrap">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-0.5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-primary-container hover:bg-primary text-on-primary px-3.5 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <MessageCircle
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
              aria-hidden="true"
            />
            <span>Pedir ahora</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              isMenuOpen
                ? "Cerrar menú de navegación"
                : "Abrir menú de navegación"
            }
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="lg:hidden border-t border-surface-container-high/50 bg-surface/95 backdrop-blur-md"
        >
          <ul className="max-w-[1240px] mx-auto px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
