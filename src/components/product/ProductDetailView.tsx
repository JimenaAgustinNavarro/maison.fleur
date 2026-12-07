"use client";

import { useState } from "react";
import {
  Check,
  Gift,
  Info,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
} from "lucide-react";
import { CatalogImage } from "@/components/ui/CatalogImage";
import { buildWhatsAppUrl, formatPenPrice } from "@/config/site";
import {
  buildCustomOrderMessage,
  COLOR_OPTIONS,
  resolveProductImage,
} from "@/data/products";
import type { ColorId, Product } from "@/types/catalog";

interface ProductDetailViewProps {
  product: Product;
}

const MAX_DEDICATION_LENGTH = 160;

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const initialFlowerId = product.flowerVariants?.[0]?.id;
  const initialColorId = product.availableColors[0];

  const [selectedFlowerId, setSelectedFlowerId] = useState<string | undefined>(
    initialFlowerId,
  );
  const [selectedColorId, setSelectedColorId] = useState<ColorId | undefined>(
    initialColorId,
  );
  const [activeImageSrc, setActiveImageSrc] = useState<string>(() =>
    resolveProductImage(product, initialColorId, initialFlowerId),
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [dedication, setDedication] = useState<string>("");

  const activeFlowerVariant = product.flowerVariants?.find(
    (variant) => variant.id === selectedFlowerId,
  );

  const canCustomizeColor =
    product.availableColors.length > 0 &&
    (activeFlowerVariant ? activeFlowerVariant.supportsCustomColors : true);

  const availableColorOptions = COLOR_OPTIONS.filter((option) =>
    product.availableColors.includes(option.id),
  );
  const activeColorOption = availableColorOptions.find(
    (option) => option.id === selectedColorId,
  );

  const activeGalleryIndex = product.gallery.findIndex(
    (item) => item.src === activeImageSrc,
  );
  const activeImageAlt =
    (activeGalleryIndex >= 0
      ? product.gallery[activeGalleryIndex]?.alt
      : undefined) ?? product.name;

  const totalAmount = product.price * quantity;
  const formattedUnitPrice = formatPenPrice(product.price);
  const formattedTotal = formatPenPrice(totalAmount);

  const whatsappMessage = buildCustomOrderMessage({
    product,
    quantity,
    color: canCustomizeColor ? selectedColorId : undefined,
    flowerVariantId: selectedFlowerId,
    dedication,
  });
  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  function handleSelectFlower(flowerId: string) {
    setSelectedFlowerId(flowerId);
    setActiveImageSrc(resolveProductImage(product, selectedColorId, flowerId));
  }

  function handleSelectColor(colorId: ColorId) {
    setSelectedColorId(colorId);
    setActiveImageSrc(resolveProductImage(product, colorId, selectedFlowerId));
  }

  function handleDecrementQuantity() {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  }

  function handleIncrementQuantity() {
    setQuantity((prev) => prev + 1);
  }

  return (
    <>
      <section
        aria-label="Personalización de producto"
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
      >
        {/* Galería */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-outline-variant/40 bg-surface-container-low md:rounded-3xl">
            <CatalogImage
              src={activeImageSrc}
              alt={activeImageAlt}
              fallbackLabel={product.name}
              className="h-full w-full object-cover transition-opacity duration-300"
            />

            {product.badge ? (
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-secondary-fixed px-3.5 py-1 text-xs font-semibold tracking-wide text-on-secondary-fixed shadow-sm">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {product.badge}
              </span>
            ) : null}

            {product.gallery.length > 1 && activeGalleryIndex >= 0 ? (
              <span
                aria-label={`Imagen ${activeGalleryIndex + 1} de ${product.gallery.length}`}
                className="absolute bottom-4 right-4 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-on-surface backdrop-blur-md"
              >
                {activeGalleryIndex + 1} / {product.gallery.length}
              </span>
            ) : null}
          </div>

          {product.gallery.length > 1 ? (
            <div
              role="group"
              aria-label="Galería de miniaturas"
              className="mt-4 flex gap-3 overflow-x-auto pb-1"
            >
              {product.gallery.map((item) => {
                const isSelected = item.src === activeImageSrc;
                return (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActiveImageSrc(item.src)}
                    aria-label={`Ver ${item.alt}`}
                    aria-pressed={isSelected}
                    className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-container-low transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      isSelected
                        ? "ring-2 ring-primary ring-offset-2"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <CatalogImage
                      src={item.src}
                      alt={item.alt}
                      fallbackLabel={product.name}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Panel de personalización */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="space-y-3 border-b border-outline-variant/40 pb-6">
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold text-primary">
              {formattedUnitPrice}
            </p>
            <p className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
              {product.fullDescription}
            </p>
          </div>

          {/* Paso 1: Selector de flor (si aplica) */}
          {product.flowerVariants && product.flowerVariants.length > 0 ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-on-surface">
                  1. Elige la variedad de flor
                </span>
                {activeFlowerVariant ? (
                  <span className="text-xs font-medium text-primary">
                    {activeFlowerVariant.label}
                  </span>
                ) : null}
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {product.flowerVariants.map((variant) => {
                  const isActive = variant.id === selectedFlowerId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => handleSelectFlower(variant.id)}
                      aria-pressed={isActive}
                      className={`flex items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        isActive
                          ? "border-primary bg-primary/10 text-primary shadow-sm"
                          : "border-outline-variant/60 bg-surface-container-lowest text-on-surface hover:border-primary/50 hover:bg-surface-container-low"
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Selector de color o nota de acabado */}
          {canCustomizeColor ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-on-surface">
                  {product.flowerVariants?.length
                    ? "2. Elige el color de tu flor"
                    : "Elige el color"}
                </span>
                {activeColorOption ? (
                  <span className="text-xs font-medium text-on-surface-variant">
                    Color:{" "}
                    <strong className="font-semibold text-on-surface">
                      {activeColorOption.label}
                    </strong>
                  </span>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {availableColorOptions.map((option) => {
                  const isSelected = option.id === selectedColorId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectColor(option.id)}
                      aria-label={option.label}
                      aria-pressed={isSelected}
                      title={option.label}
                      className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        isSelected
                          ? "scale-105 ring-2 ring-primary ring-offset-2"
                          : "hover:scale-105"
                      }`}
                    >
                      <span
                        className={`h-8 w-8 rounded-full ${
                          option.border
                            ? "border border-outline-variant"
                            : "border border-black/10"
                        }`}
                        style={{ backgroundColor: option.hex }}
                        aria-hidden="true"
                      />
                      {isSelected ? (
                        <Check
                          className={`absolute h-4 w-4 ${
                            option.id === "blanco" ||
                            option.id === "amarillo" ||
                            option.id === "beige"
                              ? "text-on-surface"
                              : "text-white"
                          }`}
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : product.availableColors.length === 0 ? (
            <div className="flex items-center gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container-low px-4 py-3 text-sm text-on-surface">
              <Sparkles
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                Acabado:{" "}
                <strong>
                  {product.customizationStyleLabel ?? "Estilo vintage único"}
                </strong>
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container-low px-4 py-3 text-sm text-on-surface-variant">
              <Info
                className="h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>El girasol conserva su tono amarillo clásico</span>
            </div>
          )}

          {/* Ficha informativa de empaque incluido */}
          <div className="flex items-start gap-3 rounded-2xl border border-outline-variant/50 bg-surface-container-low/70 px-4 py-3.5">
            <Gift
              className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div className="space-y-0.5 text-sm">
              <p className="font-semibold text-on-surface">
                Empaque incluido
              </p>
              <p className="text-on-surface-variant">{product.packaging}</p>
            </div>
          </div>

          {/* Dedicatoria opcional */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="product-dedication"
                className="text-sm font-semibold text-on-surface"
              >
                Dedicatoria opcional
              </label>
              <span className="text-xs text-on-surface-variant">
                {dedication.length} / {MAX_DEDICATION_LENGTH}
              </span>
            </div>
            <textarea
              id="product-dedication"
              rows={3}
              maxLength={MAX_DEDICATION_LENGTH}
              value={dedication}
              onChange={(event) => setDedication(event.target.value)}
              placeholder="Escribe el mensaje que irá en tu tarjeta dedicatoria..."
              className="w-full resize-none rounded-2xl border border-outline-variant/70 bg-surface-container-lowest px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Cantidad y total */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-low/60 px-4 py-3.5">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-on-surface">
                Cantidad
              </span>
              <div className="inline-flex items-center rounded-full border border-outline-variant/70 bg-surface-container-lowest p-1">
                <button
                  type="button"
                  onClick={handleDecrementQuantity}
                  disabled={quantity <= 1}
                  aria-label="Disminuir cantidad"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface transition-colors hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-[2.25rem] text-center text-sm font-semibold text-on-surface"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrementQuantity}
                  aria-label="Aumentar cantidad"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs text-on-surface-variant">Total estimado</p>
              <p className="text-lg font-semibold text-primary">
                {formattedTotal}
              </p>
            </div>
          </div>

          {/* CTA principal */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-4 text-base font-semibold text-on-primary shadow-sm transition-all hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Pedir por WhatsApp — {formattedTotal}</span>
          </a>
        </div>
      </section>

      {/* Sticky Action Dock móvil */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-surface-container-high bg-surface/95 px-5 py-3 backdrop-blur-xl md:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-on-surface-variant">Total estimado</p>
            <p className="truncate text-base font-semibold text-on-surface">
              {formattedTotal}
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Pedir por WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
