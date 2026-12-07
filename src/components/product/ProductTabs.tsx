"use client";

import { useState } from "react";
import { CheckCircle2, PackageCheck, Sparkles, Truck } from "lucide-react";
import type { Product } from "@/types/catalog";

interface ProductTabsProps {
  product: Product;
}

type TabId = "composicion" | "cuidados" | "envios";

interface TabDefinition {
  id: TabId;
  label: string;
}

const TABS: TabDefinition[] = [
  { id: "composicion", label: "Composición y presentación" },
  { id: "cuidados", label: "Cuidados del chenille" },
  { id: "envios", label: "Envíos y entregas" },
];

export function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("composicion");

  return (
    <section
      aria-label="Detalles adicionales del producto"
      className="mt-14 rounded-3xl border border-outline-variant/40 bg-surface-container-low/60 p-6 sm:p-8"
    >
      <div
        role="tablist"
        aria-label="Información del arreglo"
        className="flex flex-wrap gap-2 border-b border-outline-variant/40 pb-4"
      >
        {TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                isSelected
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="pt-6">
        {activeTab === "composicion" ? (
          <div
            id="panel-composicion"
            role="tabpanel"
            aria-labelledby="tab-composicion"
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-on-surface">
              <PackageCheck
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              <span>¿Qué incluye este arreglo?</span>
            </div>
            <ul className="space-y-2.5">
              {product.includedItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-outline-variant/40 bg-surface-container-lowest px-4 py-3 text-sm text-on-surface-variant">
              <strong className="font-semibold text-on-surface">
                Presentación:
              </strong>{" "}
              {product.packaging}
            </div>
          </div>
        ) : null}

        {activeTab === "cuidados" ? (
          <div
            id="panel-cuidados"
            role="tabpanel"
            aria-labelledby="tab-cuidados"
            className="space-y-3"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-on-surface">
              <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Cómo conservar tus flores eternas</span>
            </div>
            <ul className="space-y-2.5 text-sm text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  No necesitan agua ni humedad; mantenlas siempre en un ambiente
                  seco.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Realiza limpieza en seco retirando el polvo suavemente con un
                  pincel suave o aire frío.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Evita la exposición directa al sol intenso para preservar la
                  intensidad de sus tonos.
                </span>
              </li>
            </ul>
          </div>
        ) : null}

        {activeTab === "envios" ? (
          <div
            id="panel-envios"
            role="tabpanel"
            aria-labelledby="tab-envios"
            className="space-y-3"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-on-surface">
              <Truck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Coordinación artesanal y entrega</span>
            </div>
            <ul className="space-y-2.5 text-sm text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Cada pieza se elabora a mano bajo pedido con 2 a 4 días de
                  anticipación.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>
                  Contamos con delivery coordinado y entrega en punto acordado
                  directamente por WhatsApp según tu disponibilidad.
                </span>
              </li>
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
