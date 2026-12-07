"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { CatalogImage } from "@/components/ui/CatalogImage";
import { buildWhatsAppUrl, formatPenPrice } from "@/config/site";
import { CATALOG_FILTERS } from "@/data/content";
import {
  COLOR_OPTIONS,
  buildQuickOrderMessage,
  getProductsByCategory,
} from "@/data/products";
import type { CatalogFilter, ColorOption } from "@/types/catalog";

const COLOR_MAP = new Map<ColorOption["id"], ColorOption>(
  COLOR_OPTIONS.map((color) => [color.id, color]),
);

export function CatalogSection() {
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>("todos");
  const visibleProducts = getProductsByCategory(activeFilter);

  return (
    <section id="catalogo" className="scroll-mt-20 md:scroll-mt-24 py-14 md:py-20">
      <div className="max-w-[1240px] mx-auto px-5 md:px-12 space-y-8 md:space-y-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
              Nuestro Catálogo
            </h2>
            <p className="text-sm sm:text-base text-tertiary leading-relaxed">
              Elige tu modelo favorito y personaliza los colores directamente por
              WhatsApp.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar catálogo por categoría"
            className="flex items-center gap-2 overflow-x-auto max-w-full pb-1"
          >
            {CATALOG_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visibleProducts.map((product) => {
            const productHref = `/producto/${product.slug}`;
            const quickWhatsAppUrl = buildWhatsAppUrl(
              buildQuickOrderMessage(product),
            );
            const productColors = product.availableColors
              .map((colorId) => COLOR_MAP.get(colorId))
              .filter((item): item is ColorOption => item !== undefined);

            return (
              <article
                key={product.slug}
                className="group rounded-3xl bg-surface-container-lowest border border-outline-variant/70 overflow-hidden flex flex-col transition-shadow hover:shadow-md"
              >
                <Link
                  href={productHref}
                  className="relative block aspect-[4/3] md:aspect-square overflow-hidden bg-surface-container-low"
                >
                  <CatalogImage
                    src={product.defaultImage}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {product.badge ? (
                    <span className="absolute top-3 left-3 rounded-full bg-secondary-fixed text-secondary px-3 py-1 text-xs font-semibold shadow-xs">
                      {product.badge}
                    </span>
                  ) : null}
                </Link>

                <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
                  <div className="space-y-2">
                    <Link href={productHref} className="inline-block">
                      <h3 className="font-serif text-xl font-semibold text-on-surface group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-tertiary leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  {productColors.length > 0 ? (
                    <div className="flex items-center gap-2 flex-wrap">
                      {productColors.map((color) => (
                        <span
                          key={color.id}
                          title={color.label}
                          aria-label={color.label}
                          style={{ backgroundColor: color.hex }}
                          className={`h-5 w-5 rounded-full inline-block ${
                            color.border
                              ? "border border-outline-variant"
                              : "border border-black/5"
                          }`}
                        />
                      ))}
                    </div>
                  ) : product.customizationStyleLabel ? (
                    <div>
                      <span className="inline-block rounded-full bg-surface-container-low border border-outline-variant/60 px-3 py-1 text-xs font-medium text-tertiary">
                        {product.customizationStyleLabel}
                      </span>
                    </div>
                  ) : null}

                  <div className="mt-auto pt-4 border-t border-outline-variant/50 space-y-3">
                    <p className="font-serif text-xl font-bold text-on-surface">
                      {formatPenPrice(product.price)}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <a
                        href={quickWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-container hover:bg-primary text-on-primary px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        Pedir por WhatsApp
                      </a>

                      <Link
                        href={productHref}
                        className="text-sm font-medium text-tertiary hover:text-primary underline-offset-4 hover:underline whitespace-nowrap py-1"
                      >
                        Personalizar
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
