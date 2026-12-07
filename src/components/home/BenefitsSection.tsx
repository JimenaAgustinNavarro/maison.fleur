import type { LucideIcon } from "lucide-react";
import { Gift, Heart, Palette, Sparkles } from "lucide-react";
import { BENEFITS } from "@/data/content";
import type { BenefitItem } from "@/types/catalog";

const BENEFIT_ICONS: Record<BenefitItem["icon"], LucideIcon> = {
  sparkles: Sparkles,
  palette: Palette,
  gift: Gift,
  heart: Heart,
};

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="scroll-mt-20 md:scroll-mt-24 bg-surface-container-low py-14 md:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-12 space-y-8 md:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            ¿Por qué regalar flores de chenille?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((benefit) => {
            const IconComponent = BENEFIT_ICONS[benefit.icon];
            return (
              <article
                key={benefit.id}
                className="rounded-3xl bg-surface-container-lowest border border-outline-variant/70 p-6 space-y-4"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary-fixed text-secondary">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-on-surface">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-tertiary leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
