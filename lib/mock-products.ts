/**
 * Small, typed mock catalog used by the home screen (and later the
 * products screens) until the database-backed catalog is available.
 *
 * Identifiers are English; product names and descriptions are Spanish
 * (Argentina) because they are customer-facing. Replace this constant
 * with a data-access service in a later spec without changing consumers.
 */

/**
 * A selectable option for a product (e.g. a size or a colour).
 * `id` is a stable English identifier; `label` is Spanish customer copy.
 */
export type ProductVariant = {
  id: string;
  label: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  shortDescription: string;
  variants?: ProductVariant[];
};

export const mockProducts: Product[] = [
  {
    id: 1,
    slug: "remera-oversize-estampada",
    name: "Remera oversize estampada",
    category: "Textiles",
    price: 18900,
    shortDescription: "Algodón pesado con tu estampa favorita.",
    variants: [
      { id: "size-s", label: "S" },
      { id: "size-m", label: "M" },
      { id: "size-l", label: "L" },
      { id: "size-xl", label: "XL" },
    ],
  },
  {
    id: 2,
    slug: "buzo-canguro-personalizado",
    name: "Buzo canguro personalizado",
    category: "Textiles",
    price: 32500,
    shortDescription: "Abrigo cómodo con diseño a elección.",
    variants: [
      { id: "size-s", label: "S" },
      { id: "size-m", label: "M" },
      { id: "size-l", label: "L" },
      { id: "size-xl", label: "XL" },
    ],
  },
  {
    id: 3,
    slug: "botella-termica-con-nombre",
    name: "Botella térmica con nombre",
    category: "Bebidas y objetos",
    price: 15400,
    shortDescription: "Mantiene el frío y lleva tu nombre.",
    variants: [
      { id: "capacity-12oz", label: "12 oz" },
      { id: "capacity-17oz", label: "17 oz" },
    ],
  },
  {
    id: 4,
    slug: "taza-ceramica-ilustrada",
    name: "Taza de cerámica ilustrada",
    category: "Bebidas y objetos",
    price: 9800,
    shortDescription: "Ilustración original para el mate de la mañana.",
  },
  {
    id: 5,
    slug: "planner-semanal-a5",
    name: "Planner semanal A5",
    category: "Papelería y planners",
    price: 7600,
    shortDescription: "Hojas suaves para organizar la semana.",
  },
  {
    id: 6,
    slug: "stickers-troquelados-x12",
    name: "Stickers troquelados x12",
    category: "Stickers",
    price: 3200,
    shortDescription: "Doce calcos resistentes, listos para pegar.",
  },
];
