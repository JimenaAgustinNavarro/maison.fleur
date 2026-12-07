import { formatPenPrice } from "@/config/site";
import type {
  CatalogFilter,
  ColorId,
  ColorOption,
  CustomOrderMessageParams,
  Product,
} from "@/types/catalog";

export const COLOR_OPTIONS: ColorOption[] = [
  { id: "rosado", label: "Rosado", hex: "#F4A7B9" },
  { id: "lila", label: "Lila", hex: "#C8A2C8" },
  { id: "blanco", label: "Blanco", hex: "#FFFDF9", border: true },
  { id: "amarillo", label: "Amarillo", hex: "#F6D55C" },
  { id: "rojo", label: "Rojo", hex: "#C94A4A" },
  { id: "beige", label: "Beige", hex: "#E5D3B3" },
];

export const PRODUCTS: Product[] = [
  {
    slug: "bouquet-grande-maison",
    name: "Bouquet Grande Maison",
    category: "bouquets",
    price: 70,
    badge: "Edición Especial",
    shortDescription:
      "Arreglo protagonista tejido a mano en chenille suave con volumen generoso y envoltura de atelier.",
    fullDescription:
      "Nuestro bouquet más amplio e imponente. Combina flores artesanales de chenille en tonos armónicos, follaje decorativo y un acabado pensado para celebraciones memorables que perduran sin marchitarse.",
    includedItems: [
      "12 flores artesanales de chenille",
      "Follaje decorativo y detalles de relleno",
      "Tarjeta dedicatoria personalizada",
    ],
    packaging: "Papel coreano doble capa y lazo de satén Maison Fleur.",
    availableColors: ["rosado", "lila", "amarillo", "rojo", "beige"],
    defaultImage: "/images/products/bouquet-grande-maison.jpg",
    gallery: [
      {
        src: "/images/products/bouquet-grande-maison.jpg",
        alt: "Bouquet Grande Maison de flores eternas de chenille",
      },
    ],
    relatedSlugs: [
      "bouquet-clasico-6-flores",
      "bouquet-tres-girasoles",
      "bouquet-lirio-tulipan",
    ],
  },
  {
    slug: "bouquet-clasico-6-flores",
    name: "Bouquet Clásico de 6 Flores",
    category: "bouquets",
    price: 40,
    badge: "Más pedido",
    shortDescription:
      "Equilibrio perfecto entre tamaño, color y delicadeza con seis flores eternas de chenille.",
    fullDescription:
      "El favorito para aniversarios, cumpleaños y sorpresas especiales. Cada pétalo está moldeado a mano para mantener su textura aterciopelada intacta con el paso del tiempo.",
    includedItems: [
      "6 flores eternas de chenille",
      "Follaje verde de acompañamiento",
      "Tarjeta dedicatoria personalizada",
    ],
    packaging: "Envoltura artesanal en papel coreano y cinta de tela.",
    availableColors: ["rosado", "lila", "blanco", "amarillo", "rojo", "beige"],
    defaultImage: "/images/products/bouquet-clasico-6-flores.jpg",
    variantImages: {
      rosado: "/images/products/bouquet-clasico-rosado.jpg",
      rojo: "/images/products/bouquet-clasico-rojo.jpg",
      lila: "/images/products/bouquet-clasico-lila.jpg",
    },
    gallery: [
      {
        src: "/images/products/bouquet-clasico-rosado.jpg",
        alt: "Bouquet Clásico de 6 Flores en tono rosado",
      },
      {
        src: "/images/products/bouquet-clasico-rojo.jpg",
        alt: "Bouquet Clásico de 6 Flores en tono rojo",
      },
      {
        src: "/images/products/bouquet-clasico-lila.jpg",
        alt: "Bouquet Clásico de 6 Flores en tono lila",
      },
    ],
    relatedSlugs: [
      "bouquet-grande-maison",
      "bouquet-lirio-tulipan",
      "bouquet-un-tulipan",
    ],
  },
  {
    slug: "bouquet-tres-girasoles",
    name: "Bouquet de 3 Girasoles",
    category: "girasoles",
    price: 35,
    badge: "Favorito",
    shortDescription:
      "Tres girasoles luminosos de chenille con estética cálida y envoltura vintage artesanal.",
    fullDescription:
      "Diseñado para transmitir alegría y luz duradera. Sus tres girasoles tejidos a mano destacan por el contraste entre el amarillo cálido, el centro texturizado y nuestra presentación vintage.",
    includedItems: [
      "3 girasoles artesanales de chenille",
      "Hojas y follaje de acompañamiento",
      "Tarjeta dedicatoria personalizada",
    ],
    packaging: "Papel kraft y coreano en estilo vintage con lazo natural.",
    customizationStyleLabel: "Estilo vintage único",
    availableColors: [],
    defaultImage: "/images/products/bouquet-tres-girasoles.jpg",
    gallery: [
      {
        src: "/images/products/bouquet-tres-girasoles.jpg",
        alt: "Bouquet de 3 Girasoles estilo vintage",
      },
    ],
    relatedSlugs: [
      "bouquet-un-girasol",
      "bouquet-clasico-6-flores",
      "flores-en-macetero",
    ],
  },
  {
    slug: "bouquet-lirio-tulipan",
    name: "Bouquet Lirio y Tulipán",
    category: "bouquets",
    price: 25,
    shortDescription:
      "Combinación delicada de lirio y tulipán en chenille ideal para un gesto romántico y sutil.",
    fullDescription:
      "Una composición ligera y elegante que une la silueta abierta del lirio con la forma clásica del tulipán. Perfecta para regalar un detalle significativo sin perder sofisticación.",
    includedItems: [
      "1 lirio y 2 tulipanes de chenille",
      "Follaje ligero de acabado",
      "Tarjeta dedicatoria personalizada",
    ],
    packaging: "Papel coreano en tonos neutros con cinta satinada.",
    availableColors: ["rosado", "lila", "blanco", "amarillo", "rojo", "beige"],
    defaultImage: "/images/products/bouquet-lirio-tulipan.jpg",
    variantImages: {
      rosado: "/images/products/bouquet-lirio-tulipan-rosado.jpg",
      rojo: "/images/products/bouquet-lirio-tulipan-rojo.jpg",
    },
    gallery: [
      {
        src: "/images/products/bouquet-lirio-tulipan-rosado.jpg",
        alt: "Bouquet Lirio y Tulipán en tono rosado",
      },
      {
        src: "/images/products/bouquet-lirio-tulipan-rojo.jpg",
        alt: "Bouquet Lirio y Tulipán en tono rojo",
      },
    ],
    relatedSlugs: [
      "bouquet-clasico-6-flores",
      "bouquet-un-tulipan",
      "flores-en-macetero",
    ],
  },
  {
    slug: "bouquet-un-girasol",
    name: "Bouquet de 1 Girasol",
    category: "girasoles",
    price: 17,
    shortDescription:
      "Un girasol protagonista en chenille con envoltura vintage lista para sorprender.",
    fullDescription:
      "Un detalle cálido y luminoso para alegrar el día de alguien especial. Mantiene la estética vintage característica de nuestra línea de girasoles hechos a mano.",
    includedItems: [
      "1 girasol artesanal de chenille",
      "Follaje decorativo",
      "Tarjeta dedicatoria personalizada",
    ],
    packaging: "Envoltura vintage en papel kraft y lazo decorativo.",
    customizationStyleLabel: "Estilo vintage único",
    availableColors: [],
    defaultImage: "/images/products/bouquet-un-girasol.jpg",
    gallery: [
      {
        src: "/images/products/bouquet-un-girasol.jpg",
        alt: "Bouquet de 1 Girasol estilo vintage",
      },
    ],
    relatedSlugs: [
      "bouquet-tres-girasoles",
      "bouquet-un-tulipan",
      "flores-en-macetero",
    ],
  },
  {
    slug: "bouquet-un-tulipan",
    name: "Bouquet de 1 Tulipán",
    category: "bouquets",
    price: 13,
    badge: "Detalle ideal",
    shortDescription:
      "Tulipán individual de chenille en el tono que elijas, perfecto para pequeños grandes gestos.",
    fullDescription:
      "Delicado, minimalista y duradero. Nuestro tulipán individual es ideal para fechas especiales, agradecimientos o detalles espontáneos personalizados en tu color favorito.",
    includedItems: [
      "1 tulipán artesanal de chenille",
      "Hoja moldeada a mano",
      "Tarjeta dedicatoria personalizada",
    ],
    packaging: "Envoltura individual de atelier con cinta de satén.",
    availableColors: ["rosado", "lila", "blanco", "amarillo", "rojo", "beige"],
    defaultImage: "/images/products/bouquet-un-tulipan.jpg",
    gallery: [
      {
        src: "/images/products/bouquet-un-tulipan.jpg",
        alt: "Bouquet de 1 Tulipán de chenille",
      },
    ],
    relatedSlugs: [
      "bouquet-lirio-tulipan",
      "bouquet-un-girasol",
      "flores-en-macetero",
    ],
  },
  {
    slug: "flores-en-macetero",
    name: "Flores en Macetero",
    category: "maceteros",
    price: 13,
    badge: "Para escritorio",
    shortDescription:
      "Mini macetero decorativo con flor eterna de chenille ideal para escritorios, veladores y repisas.",
    fullDescription:
      "Lleva un toque botánico eterno a tu espacio de trabajo o estudio. Elige entre cuatro variedades florales artesanales montadas en un macetero compacto listo para exhibir.",
    includedItems: [
      "1 flor artesanal de chenille según variedad elegida",
      "Macetero decorativo compacto",
      "Tarjeta dedicatoria opcional",
    ],
    packaging: "Caja protectora de entrega y lazo Maison Fleur.",
    availableColors: ["rosado", "lila", "blanco", "amarillo", "rojo", "beige"],
    flowerVariants: [
      {
        id: "girasol",
        label: "Girasol",
        image: "/images/products/macetero-girasol.jpg",
        supportsCustomColors: false,
      },
      {
        id: "lily",
        label: "Lily",
        image: "/images/products/macetero-lily.jpg",
        supportsCustomColors: true,
      },
      {
        id: "gerbera",
        label: "Gerbera",
        image: "/images/products/macetero-gerbera.jpg",
        supportsCustomColors: true,
      },
      {
        id: "tulipanes",
        label: "Tulipanes",
        image: "/images/products/macetero-tulipanes.jpg",
        supportsCustomColors: true,
      },
    ],
    defaultImage: "/images/products/macetero-girasol.jpg",
    gallery: [
      {
        src: "/images/products/macetero-girasol.jpg",
        alt: "Flores en Macetero variedad Girasol",
      },
      {
        src: "/images/products/macetero-lily.jpg",
        alt: "Flores en Macetero variedad Lily",
      },
      {
        src: "/images/products/macetero-gerbera.jpg",
        alt: "Flores en Macetero variedad Gerbera",
      },
      {
        src: "/images/products/macetero-tulipanes.jpg",
        alt: "Flores en Macetero variedad Tulipanes",
      },
    ],
    relatedSlugs: [
      "bouquet-un-tulipan",
      "bouquet-un-girasol",
      "bouquet-lirio-tulipan",
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(filter: CatalogFilter): Product[] {
  if (filter === "todos") {
    return PRODUCTS;
  }
  return PRODUCTS.filter((product) => product.category === filter);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is Product => item !== undefined);
}

export function resolveProductImage(
  product: Product,
  selectedColor?: ColorId,
  selectedFlowerVariantId?: string,
): string {
  if (selectedFlowerVariantId && product.flowerVariants) {
    const variant = product.flowerVariants.find(
      (item) => item.id === selectedFlowerVariantId,
    );
    if (variant) {
      if (
        variant.supportsCustomColors &&
        selectedColor &&
        product.variantImages?.[selectedColor]
      ) {
        return product.variantImages[selectedColor];
      }
      return variant.image;
    }
  }

  if (selectedColor && product.variantImages?.[selectedColor]) {
    return product.variantImages[selectedColor];
  }

  return product.defaultImage;
}

export function buildQuickOrderMessage(product: Product): string {
  return `Hola Maison Fleur, me gustaría pedir "${product.name}" (${formatPenPrice(product.price)}). ¿Me confirman disponibilidad?`;
}

function getColorLabel(colorId: ColorId): string {
  return (
    COLOR_OPTIONS.find((option) => option.id === colorId)?.label ?? colorId
  );
}

export function buildCustomOrderMessage({
  product,
  quantity,
  color,
  flowerVariantId,
  dedication,
}: CustomOrderMessageParams): string {
  const safeQuantity =
    Number.isFinite(quantity) && quantity >= 1 ? Math.floor(quantity) : 1;
  const totalFormatted = formatPenPrice(product.price * safeQuantity);

  const selectedVariant = flowerVariantId
    ? product.flowerVariants?.find((item) => item.id === flowerVariantId)
    : undefined;

  const lines: string[] = [
    `Hola Maison Fleur, quiero realizar un pedido personalizado:`,
    `- Producto: ${product.name}`,
    `- Cantidad: ${safeQuantity}`,
  ];

  if (selectedVariant) {
    lines.push(`- Flor: ${selectedVariant.label}`);
  }

  const allowsColor =
    product.availableColors.length > 0 &&
    (selectedVariant ? selectedVariant.supportsCustomColors : true);

  if (allowsColor && color && product.availableColors.includes(color)) {
    lines.push(`- Color: ${getColorLabel(color)}`);
  } else if (product.customizationStyleLabel) {
    lines.push(`- Estilo: ${product.customizationStyleLabel}`);
  }

  const trimmedDedication = dedication?.trim() ?? "";
  if (trimmedDedication.length > 0) {
    lines.push(`- Dedicatoria: "${trimmedDedication}"`);
  }

  lines.push(`- Total estimado: ${totalFormatted}`);
  lines.push(`¿Podrían indicarme los pasos para confirmar el pedido?`);

  return lines.join("\n");
}
