export type ProductCategory = "bouquets" | "girasoles" | "maceteros";

export type CatalogFilter = "todos" | ProductCategory;

export type ColorId =
  | "rosado"
  | "lila"
  | "blanco"
  | "amarillo"
  | "rojo"
  | "beige";

export interface ColorOption {
  id: ColorId;
  label: string;
  hex: string;
  border?: boolean;
}

export interface FlowerVariant {
  id: string;
  label: string;
  image: string;
  supportsCustomColors: boolean;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  badge?: string;
  shortDescription: string;
  fullDescription: string;
  includedItems: string[];
  packaging: string;
  customizationStyleLabel?: string;
  availableColors: ColorId[];
  flowerVariants?: FlowerVariant[];
  defaultImage: string;
  variantImages?: Partial<Record<ColorId, string>>;
  gallery: ProductGalleryImage[];
  relatedSlugs: string[];
}

export interface CatalogFilterOption {
  id: CatalogFilter;
  label: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: "sparkles" | "palette" | "gift" | "heart";
}

export interface OrderStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CustomOrderMessageParams {
  product: Product;
  quantity: number;
  color?: ColorId;
  flowerVariantId?: string;
  dedication?: string;
}
