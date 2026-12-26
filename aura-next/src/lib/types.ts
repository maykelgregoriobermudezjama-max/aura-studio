export type DepartmentSlug = "mujer" | "hombre" | "infantil" | "all";
export type InfantSegment = "all" | "bebes" | "ninas" | "ninos";

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: number;
  departments: string[];
  infantSegment: string | null;
  category: string;
  subcategory: string;
  name: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviewsCount: number;
  badgeLabel: string | null;
  tag: string | null;
  description: string;
  sizes: string[];
  colors: ProductColor[];
  image: string;
}

export interface LookHotspot {
  top: string;
  left: string;
  productId: number;
  label: string;
}

export interface DepartmentCategory {
  id: string;
  label: string;
}

export interface DepartmentConfig {
  name: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  heroBg: string;
  lookTitle: string;
  lookDesc: string;
  lookImage: string;
  lookHotspots: LookHotspot[];
  segments?: DepartmentCategory[];
  categories: DepartmentCategory[];
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  department: string;
  quantity: number;
}

export const SHOP_RULES = {
  freeShippingFromCents: 7500,
  flatShippingCents: 1200,
  defaultCoupons: { AURA15: 15 } as Record<string, number>
};

export function formatUSD(amount: number): string {
  const num = Number(amount) || 0;
  const hasCents = Math.abs(Math.round(num * 100) % 100) > 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0
  }).format(num);
}

export function cleanText(str: string | null | undefined): string {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const LETTER_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];

export function sortSizes(list: string[]): string[] {
  const rank = (s: string): [number, number, string] => {
    const key = s.trim().toUpperCase();
    const letterIdx = LETTER_SIZES.indexOf(key);
    if (letterIdx !== -1) return [0, letterIdx, key];
    const num = parseFloat(key);
    if (Number.isFinite(num) && /^[0-9]/.test(key)) {
      const isMeasure = /(ML|CM|MM|L)$/.test(key.replace(/\s+/g, ""));
      return [isMeasure ? 2 : 1, num, key];
    }
    return [3, 0, key];
  };
  return list.slice().sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    return ra[0] - rb[0] || ra[1] - rb[1] || ra[2].localeCompare(rb[2]);
  });
}

export const SEGMENT_LABELS: Record<string, string> = {
  all: "Todo Infantil",
  bebes: "Bebés (0-18m)",
  ninas: "Niñas (2-9a)",
  ninos: "Niños (2-9a)"
};

export const SUBCAT_LABELS: Record<string, string> = {
  trajes: "Trajes & Sastrería",
  camisas: "Camisas & Tops",
  pantalones: "Pantalones Sastre",
  calzado: "Calzado Artesanal",
  relojes: "Relojería",
  billeteras: "Marroquinería",
  perfumes: "Fragancias",
  accesorios: "Accesorios",
  vestidos: "Vestidos & Caídas",
  carteras: "Carteras & Bolsos",
  collares: "Joyería Fina",
  conjuntos: "Peleles & Conjuntos"
};

export const FALLBACK_IMG =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000">' +
      '<rect width="100%" height="100%" fill="#F4EFEA"/>' +
      '<text x="50%" y="49%" text-anchor="middle" fill="#B38E58" font-family="Georgia,serif" font-size="46" letter-spacing="8">AURA</text>' +
      '<text x="50%" y="55%" text-anchor="middle" fill="#948B82" font-family="Helvetica,Arial,sans-serif" font-size="17" letter-spacing="4">STUDIO</text></svg>'
  );
