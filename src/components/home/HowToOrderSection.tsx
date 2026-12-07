import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { ORDER_STEPS } from "@/data/content";

export function HowToOrderSection() {
  const customQuoteUrl = buildWhatsAppUrl(
    "Hola Maison Fleur, quiero cotizar un diseño personalizado de flores de chenille.",
  );

  return (
    <section
      id="como-pedir"
      className="scroll-mt-20 md:scroll-mt-24 py-14 md:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-12 space-y-10 md:space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            Pide tu ramo en 3 pasos sencillos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ORDER_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-3xl bg-surface-container-lowest border border-outline-variant/70 p-6 sm:p-7 space-y-4"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary-fixed text-secondary font-serif text-base font-bold">
                {item.step}
              </span>

              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  {item.title}
                </h3>
                <p className="text-sm text-tertiary leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-inverse-surface text-inverse-on-surface rounded-3xl p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
              ¿Tienes una idea especial en mente?
            </h3>
            <p className="text-sm sm:text-base text-inverse-on-surface/85 leading-relaxed">
              Armamos combinaciones a medida para cumpleaños, aniversarios y
              fechas especiales.
            </p>
          </div>

          <a
            href={customQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container-low px-6 py-3.5 text-sm font-semibold transition-colors"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Cotizar diseño personalizado
          </a>
        </div>
      </div>
    </section>
  );
}
