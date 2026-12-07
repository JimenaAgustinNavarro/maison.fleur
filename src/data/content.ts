import type {
  BenefitItem,
  CatalogFilterOption,
  FaqItem,
  OrderStep,
} from "@/types/catalog";

export const CATALOG_FILTERS: CatalogFilterOption[] = [
  { id: "todos", label: "Todos" },
  { id: "bouquets", label: "Bouquets" },
  { id: "girasoles", label: "Girasoles" },
  { id: "maceteros", label: "Maceteros" },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: "eterno",
    title: "Flores eternas",
    description:
      "Tejidas en chenille suave para conservar su forma, color y textura sin marchitarse.",
    icon: "sparkles",
  },
  {
    id: "personalizable",
    title: "Paleta a tu gusto",
    description:
      "Elige entre seis tonos de atelier o variedades para escritorio según cada ocasión.",
    icon: "palette",
  },
  {
    id: "empaque",
    title: "Presentación de regalo",
    description:
      "Cada bouquet y macetero incluye envoltura artesanal y tarjeta dedicatoria.",
    icon: "gift",
  },
  {
    id: "artesanal",
    title: "Hecho a mano",
    description:
      "Cada pétalo se arma pieza por pieza con dedicación y cuidado en los detalles.",
    icon: "heart",
  },
];

export const ORDER_STEPS: OrderStep[] = [
  {
    step: "01",
    title: "Elige tu arreglo",
    description:
      "Explora nuestros 7 diseños entre bouquets, girasoles vintage y maceteros de escritorio.",
  },
  {
    step: "02",
    title: "Personaliza los detalles",
    description:
      "Selecciona el color o variedad floral, la cantidad y escribe tu mensaje dedicatorio.",
  },
  {
    step: "03",
    title: "Confirma por WhatsApp",
    description:
      "Envíanos tu resumen generado en un clic para coordinar fecha de elaboración y entrega.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "anticipacion",
    question: "¿Con cuánta anticipación debo hacer mi pedido?",
    answer:
      "Cada pieza se elabora a mano bajo pedido. Recomendamos reservar con 2 a 3 días de anticipación para asegurar tu fecha ideal, aunque puedes consultarnos por disponibilidad inmediata.",
  },
  {
    id: "colores",
    question: "¿Puedo elegir o combinar los colores de mi bouquet?",
    answer:
      "Sí. En los bouquets personalizables puedes escoger entre rosado, lila, blanco, amarillo, rojo y beige según el diseño. Los arreglos de girasoles mantienen su estilo vintage único.",
  },
  {
    id: "envios",
    question: "¿Cómo coordinan los envíos y entregas?",
    answer:
      "Coordinamos directamente por WhatsApp el punto de entrega o el envío a domicilio según tu distrito, confirmando contigo el horario y los detalles antes de despachar.",
  },
  {
    id: "cuidados",
    question: "¿Qué cuidados requieren las flores de chenille?",
    answer:
      "No necesitan agua ni luz solar directa. Para mantenerlas impecables, basta con retirar suavemente el polvo con aire frío o un cepillo de cerdas suaves y evitar la humedad.",
  },
];
