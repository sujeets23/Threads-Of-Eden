import design21 from "@/assets/Christmas designs/21.png";
import design22 from "@/assets/Christmas designs/22.png";
import design23 from "@/assets/Christmas designs/23.png";
import design24 from "@/assets/Christmas designs/24.png";
import design25 from "@/assets/Christmas designs/25.png";
import designHolyNight from "@/assets/Christmas designs/holy night.png";
import designKidsHoHo from "@/assets/Christmas designs/kids ho ho.png";
import designUnisex from "@/assets/Christmas designs/unisex.png";
import christmasBundleBanner from "@/assets/christmas-bundle-banner.jpg";
import teeRetroMerryNavy from "@/assets/Christmas designs/tee-retro-merry-navy.jpg";
import teeSantaFriendsWhite from "@/assets/Christmas designs/tee-santa-friends-white.jpg";
import teeJoyWorldWhite from "@/assets/Christmas designs/tee-joy-world-white.jpg";
import teeHolidayCrewWhite from "@/assets/Christmas designs/tee-holiday-crew-white.jpg";
import teeIsaiahBornBlack from "@/assets/Christmas designs/tee-isaiah-born-black.jpg";
import teeIsaiahBornNavy from "@/assets/Christmas designs/tee-isaiah-born-navy.jpg";
import teeHolyNightWhite from "@/assets/Christmas designs/tee-holy-night-white.jpg";
import teeHolyNightBlack from "@/assets/Christmas designs/tee-holy-night-black.jpg";
import teeJesusReasonBlack from "@/assets/Christmas designs/tee-jesus-reason-black.jpg";
import teeSaviorBornBlack from "@/assets/Christmas designs/tee-savior-born-black.jpg";
import teeSaviorBornWhite from "@/assets/Christmas designs/tee-savior-born-white.jpg";
import teeFestiveQuadBlack from "@/assets/Christmas designs/tee-festive-quad-black.jpg";
import teeTownOfDavidWhite from "@/assets/Christmas designs/tee-town-of-david-white.jpg";
import heroTeeFestiveQuadWhite from "@/assets/Christmas designs/hero-tee-festive-quad-white.png";
import heroTeeJesusReasonNavy from "@/assets/Christmas designs/hero-tee-jesus-reason-navy.png";
import heroTeeSantaFriendsWhite from "@/assets/Christmas designs/hero-tee-santa-friends-white.png";
import heroTeeRetroMerryNavy from "@/assets/Christmas designs/hero-tee-retro-merry-navy.png";
import heroTeeSaviorBornBlack from "@/assets/Christmas designs/hero-tee-savior-born-black.png";
import heroTeeHolidayCrewBlack from "@/assets/Christmas designs/hero-tee-holiday-crew-black.png";
import heroTeeJoyWorldBlack from "@/assets/Christmas designs/hero-tee-joy-world-black.png";
import heroTeeJoyWorldWhite from "@/assets/Christmas designs/hero-tee-joy-world-white.png";
import heroTeeFestiveQuadRed from "@/assets/Christmas designs/hero-tee-festive-quad-red.png";
import heroTeeHolyNightRed from "@/assets/Christmas designs/hero-tee-holy-night-red.png";
import heroTeeIsaiahBornBlack from "@/assets/Christmas designs/hero-tee-isaiah-born-black.png";
import heroTeeIsaiahBornNavy from "@/assets/Christmas designs/hero-tee-isaiah-born-navy.png";
import heroTeeTownOfDavidWhite from "@/assets/Christmas designs/hero-tee-town-of-david-white.png";
import frameVideo1 from "@/assets/videos/frame-showcase-1.mp4";
import frameVideo2 from "@/assets/videos/frame-showcase-2.mp4";
import frameVideo3 from "@/assets/videos/frame-showcase-3.mp4";
import frameVideo4 from "@/assets/videos/frame-showcase-4.mp4";
import frameVideo5 from "@/assets/videos/frame-showcase-5.mp4";
import ledDoor from "@/assets/LED Frames/i-am-the-door-john-10-9-led-frame.jpeg";
import ledSecretPlace from "@/assets/LED Frames/secret-place-of-his-presence-led-frame.jpeg";
import ledSheep from "@/assets/LED Frames/my-sheep-listen-led-frame.jpeg";
import ledHelp from "@/assets/LED Frames/my-help-comes-led-frame.jpeg";
import ledRemain from "@/assets/LED Frames/remain-in-me-led-frame.jpeg";

export interface ProductColor {
  name: string;
  hex: string;
  img?: string;
}

export interface ProductVariant {
  size: string;
  originalPrice: string;
  price: string;
  inStock?: boolean;
  stockCount?: number;
}

export type DepartmentType = "Men" | "Women" | "Kids" | "Unisex" | "Accessories";

export const CHRISTMAS_SUB_FILTERS = {
  Men: ["Round Neck", "Polo", "Hoodies"],
  Women: ["Round Neck", "Polo", "Hoodies"],
  Kids: ["Boys", "Girls"],
} as const;

export type ChristmasDepartment = keyof typeof CHRISTMAS_SUB_FILTERS;

export interface Product {
  id: string;
  name: string;
  category: string;
  department?: DepartmentType;
  subCategory?: string;
  price: string;
  originalPrice?: string;
  note: string;
  description: string;
  img: string;
  video?: string;
  images?: string[];
  colorImages?: Record<string, string>;
  details: string[];
  sizes: string[];
  variants?: ProductVariant[];
  colors: ProductColor[];
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  badge?: string;
}

export interface StoreHeroSettings {
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  eyebrow: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  videoUrl?: string;
}

export interface StoreAnnouncementSettings {
  enabled: boolean;
  text: string;
}

export interface StoreContactSettings {
  email: string;
  phone: string;
  address: string;
}

export interface StoreSettings {
  brandName: string;
  brandTagline: string;
  hero: StoreHeroSettings;
  announcement: StoreAnnouncementSettings;
  marqueeItems: string[];
  contact: StoreContactSettings;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: string;
  quantity: number;
  size?: string;
  color?: string;
  img?: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  paymentMethod: "razorpay" | "cod";
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  createdAt: string;
}

export const INITIAL_CATEGORIES = [
  "All",
  "Christmas Tees",
  "Scripture Tees",
  "Christmas Bundle",
  "Oversized T-Shirts",
  "Men T-Shirts",
  "Women T-Shirts",
  "Kids T-Shirts",
  "Unisex Hoodie",
  "LED Photo Frame",
  "Regular Photo Frame",
];

export const LED_FRAME_VARIANTS: ProductVariant[] = [
  { size: "29 × 47", originalPrice: "₹9,500", price: "₹8,500", inStock: true },
  { size: "24 × 33", originalPrice: "₹5,600", price: "₹4,500", inStock: true },
  { size: "16 × 24", originalPrice: "₹2,900", price: "₹2,600", inStock: true },
  { size: "12 × 16", originalPrice: "₹2,000", price: "₹1,800", inStock: true },
  { size: "8 × 12", originalPrice: "₹1,300", price: "₹1,100", inStock: true },
  { size: "6 × 8", originalPrice: "₹1,100", price: "₹900", inStock: true },
];

export function parsePriceNumber(priceStr?: string): number {
  if (!priceStr) return 0;
  return parseInt(priceStr.replace(/[^0-9]/g, ""), 10) || 0;
}

export function getStartingVariant(product: Product): ProductVariant | undefined {
  const variants = product.variants?.filter((v) => v.inStock !== false) || [];
  if (variants.length === 0) return undefined;
  return variants.reduce((lowest, v) =>
    parsePriceNumber(v.price) < parsePriceNumber(lowest.price) ? v : lowest,
  );
}

export function calculateDynamicDiscount(offerPriceStr?: string, originalPriceStr?: string): number {
  const offer = parsePriceNumber(offerPriceStr);
  const orig = parsePriceNumber(originalPriceStr);
  if (!orig || orig <= offer) return 0;
  return Math.round(((orig - offer) / orig) * 100);
}

export const REGULAR_FRAME_VARIANTS: ProductVariant[] = [
  { size: "12 × 18", originalPrice: "₹1,900", price: "₹1,500", inStock: true },
  { size: "10 × 15", originalPrice: "₹1,500", price: "₹1,200", inStock: true },
  { size: "8 × 12", originalPrice: "₹1,000", price: "₹800", inStock: true },
  { size: "6 × 9", originalPrice: "₹700", price: "₹500", inStock: true },
];

const OFFICIAL_CHRISTMAS_CATALOG: Record<string, { price: string; originalPrice: string; department: DepartmentType; subCategory: string }> = {
  "retro-merry-christmas-navy-tee": { price: "₹499", originalPrice: "₹699", department: "Unisex", subCategory: "Christmas Edition" },
  "festive-squad-merry-christmas-tee": { price: "₹499", originalPrice: "₹699", department: "Unisex", subCategory: "Christmas Edition" },
  "joy-to-the-world-nativity-tee": { price: "₹499", originalPrice: "₹699", department: "Unisex", subCategory: "Christmas Edition" },
  "cozy-holiday-crew-christmas-tee": { price: "₹499", originalPrice: "₹699", department: "Unisex", subCategory: "Christmas Edition" },
  "isaiah-9-6-child-is-born-tee": { price: "₹999", originalPrice: "₹1,299", department: "Unisex", subCategory: "Scripture + Christmas Edition" },
  "holy-night-watercolor-hanger-tee": { price: "₹699", originalPrice: "₹999", department: "Unisex", subCategory: "Christmas Edition" },
  "jesus-reason-for-season-black-tee": { price: "₹499", originalPrice: "₹699", department: "Unisex", subCategory: "Scripture + Christmas Edition Oversized" },
  "luke-2-11-savior-is-born-tee": { price: "₹699", originalPrice: "₹999", department: "Unisex", subCategory: "Scripture + Christmas Edition" },
  "festive-quad-merry-christmas-tee": { price: "₹499", originalPrice: "₹699", department: "Unisex", subCategory: "Christmas Edition" },
  "today-in-david-savior-tee": { price: "₹999", originalPrice: "₹1,299", department: "Unisex", subCategory: "Scripture + Christmas Edition" },
};

export function applyOfficialCatalogMetadata(products: Product[]): Product[] {
  return products.map((product) => {
    const official = OFFICIAL_CHRISTMAS_CATALOG[product.id];
    if (!official) return product;
    return {
      ...product,
      price: official.price,
      originalPrice: official.originalPrice,
      department: official.department,
      subCategory: official.subCategory,
    };
  });
}

const OUTDATED_LED_PRICES = new Set(["₹885", "₹5,900", "₹3,500", "₹1,770", "₹1,062"]);

export function mergeCanonicalProducts(storedOrRemote: Product[]): Product[] {
  const byId = new Map(storedOrRemote.map((product) => [product.id, product]));
  INITIAL_PRODUCTS.forEach((canonical) => {
    const existing = byId.get(canonical.id);
    if (!existing) {
      byId.set(canonical.id, canonical);
    } else if (canonical.category.includes("Photo Frame")) {
      const hasOutdatedLedPrices =
        canonical.category === "LED Photo Frame" &&
        (OUTDATED_LED_PRICES.has(existing.price) ||
          Boolean(existing.variants?.some((v) => OUTDATED_LED_PRICES.has(v.price))));
      const mergedVariants =
        !existing.variants?.length || hasOutdatedLedPrices
          ? canonical.variants
          : existing.variants;
      const startVariant = mergedVariants?.length
        ? getStartingVariant({ ...canonical, variants: mergedVariants })
        : undefined;
      byId.set(canonical.id, {
        ...existing,
        variants: mergedVariants,
        sizes: mergedVariants?.length
          ? mergedVariants.map((v) => v.size)
          : existing.sizes?.length
            ? existing.sizes
            : canonical.sizes,
        price: startVariant?.price || canonical.price,
        originalPrice: startVariant?.originalPrice || canonical.originalPrice,
        img: canonical.img || existing.img,
        images: existing.images?.length ? existing.images : canonical.images,
      });
    }
  });
  return Array.from(byId.values());
}

export const INITIAL_PRODUCTS: Product[] = [
  // --- Official Christmas Collection Designs ---
  {
    id: "christmas-edition-bundle",
    name: "Special Christmas Edition Bundle",
    category: "Christmas Bundle",
    department: "Unisex",
    subCategory: "Christmas Bundle",
    price: "₹1,999",
    originalPrice: "₹3,199",
    note: "Scented Candles · Free T-Shirt · Coffee Mug · LED Frame",
    description:
      "Our limited-edition Christmas Gift Bundle curated for meaningful gifting. Includes two artisanal scented Christmas candles, a FREE heavyweight faith-inspired t-shirt, a matte ceramic holiday coffee mug, and a warm edge-lit LED photo frame.",
    img: christmasBundleBanner,
    details: [
      "2x Artisanal Scented Christmas Jar Candles",
      "1x FREE Heavyweight Cotton Christmas T-Shirt (select size)",
      "1x Matte Ceramic Holiday Coffee Mug",
      "1x Warm Edge-Lit Wooden LED Photo Frame",
      "Packed in festive ready-to-gift keepsake box",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Forest Pine & Cream", hex: "#1C3F24", img: christmasBundleBanner },
    ],
    inStock: true,
    stockCount: 30,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Bundle",
  },
  {
    id: "retro-merry-christmas-navy-tee",
    name: "Retro Merry Christmas Trees T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Christmas",
    price: "₹499",
    originalPrice: "₹699",
    note: "100% combed cotton · Retro 70s holiday script",
    description:
      "Vintage-inspired 'Merry Christmas' typography paired with warm retro evergreen silhouettes on deep navy combed cotton.",
    img: heroTeeRetroMerryNavy,
    details: [
      "100% premium combed cotton",
      "Soft-touch vintage puff-style screen print",
      "Relaxed unisex crewneck fit",
      "Pre-shrunk fabric for lasting shape",
      "Machine wash cold, air dry in shade",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Midnight Navy", hex: "#1B2B4B", img: heroTeeRetroMerryNavy }],
    inStock: true,
    stockCount: 40,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "festive-squad-merry-christmas-tee",
    name: "Santa & Friends Merry Christmas T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Christmas",
    price: "₹499",
    originalPrice: "₹699",
    note: "Soft breathable cotton · Santa, reindeer & snowman",
    description:
      "A cheerful holiday tee featuring Santa Claus, a festive reindeer, snowmen, and a decorated Christmas tree over bold 'Merry Christmas' lettering.",
    img: heroTeeSantaFriendsWhite,
    details: [
      "100% soft breathable combed cotton",
      "Vibrant fade-resistant festive print",
      "Comfortable everyday crewneck cut",
      "Skin-friendly inks",
      "Machine wash cold, inside out",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Chalk White", hex: "#FFFFFF", img: heroTeeSantaFriendsWhite }],
    inStock: true,
    stockCount: 38,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "joy-to-the-world-nativity-tee",
    name: "Joy to the World Nativity Ornament T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Christmas",
    price: "₹499",
    originalPrice: "₹699",
    note: "100% combed cotton · Nativity ornament emblem",
    description:
      "Celebrate the true meaning of Christmas with this 'Joy to the World' tee featuring a Bethlehem nativity ornament framed by winter snowflakes.",
    img: heroTeeJoyWorldWhite,
    details: [
      "100% premium combed organic cotton",
      "Crisp festive red & forest green print",
      "Unisex relaxed crewneck silhouette",
      "Pre-shrunk fabric",
      "Machine wash cold, air dry in shade",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Chalk White", hex: "#FFFFFF", img: heroTeeJoyWorldWhite },
      { name: "Classic Black", hex: "#141414", img: heroTeeJoyWorldBlack },
    ],
    inStock: true,
    stockCount: 42,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "cozy-holiday-crew-christmas-tee",
    name: "Holiday Crew Merry Christmas T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Christmas",
    price: "₹499",
    originalPrice: "₹699",
    note: "100% combed cotton · Illustrated winter crew",
    description:
      "Playful holiday tee showcasing a tartan-scarf reindeer, cocoa-loving snowmen, and Santa beneath classic 'Merry Christmas' script.",
    img: heroTeeHolidayCrewBlack,
    details: [
      "100% soft combed cotton",
      "Detailed multi-color festive illustration",
      "Relaxed unisex fit",
      "Pre-shrunk and breathable",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Classic Black", hex: "#141414", img: heroTeeHolidayCrewBlack },
      { name: "Chalk White", hex: "#FFFFFF", img: teeHolidayCrewWhite },
    ],
    inStock: true,
    stockCount: 35,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "isaiah-9-6-child-is-born-tee",
    name: "For to Us a Child Is Born (Isaiah 9:6) T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Scripture + Christmas Edition",
    price: "₹999",
    originalPrice: "₹1,299",
    note: "220 GSM cotton · Isaiah 9:6 Nativity scripture",
    description:
      "Scripture-inspired Christmas tee proclaiming Isaiah 9:6 — 'For to us a child is born, to us a son is given' — above a glowing Bethlehem manger scene.",
    img: heroTeeIsaiahBornBlack,
    details: [
      "220 GSM heavyweight combed cotton",
      "High-contrast scripture & nativity print",
      "Available in Classic Black and Midnight Navy",
      "Pre-shrunk tailored crewneck",
      "Machine wash cold, inside out",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Classic Black", hex: "#141414", img: heroTeeIsaiahBornBlack },
      { name: "Midnight Navy", hex: "#1B2B4B", img: heroTeeIsaiahBornNavy },
    ],
    inStock: true,
    stockCount: 50,
    isFeatured: true,
    isNewArrival: true,
    badge: "Scripture Series",
  },
  {
    id: "holy-night-watercolor-hanger-tee",
    name: "Holy Night 4-Panel Nativity T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Christmas",
    price: "₹699",
    originalPrice: "₹999",
    note: "100% combed cotton · Watercolor Bethlehem panels",
    description:
      "Four-panel starry night watercolor artwork depicting the Bethlehem manger beneath the Christmas star with 'holy night' calligraphy.",
    img: heroTeeHolyNightRed,
    details: [
      "100% premium combed cotton",
      "Rich watercolor-effect nativity artwork",
      "Available in Crimson Red, Chalk White, and Classic Black",
      "Relaxed unisex crewneck fit",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Crimson Red", hex: "#B91C1C", img: heroTeeHolyNightRed },
      { name: "Chalk White", hex: "#FFFFFF", img: teeHolyNightWhite },
      { name: "Classic Black", hex: "#141414", img: teeHolyNightBlack },
    ],
    inStock: true,
    stockCount: 44,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "jesus-reason-for-season-black-tee",
    name: "Jesus Is the Reason for the Season T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Scripture + Christmas Edition Oversized",
    price: "₹499",
    originalPrice: "₹699",
    note: "100% combed cotton · Cross & gold star tree print",
    description:
      "Festive tree-shaped calligraphy reading 'Jesus is the Reason for the Season', crowned with a radiant golden cross and Bethlehem star.",
    img: heroTeeJesusReasonNavy,
    details: [
      "100% premium combed cotton",
      "Luminous gold, forest & crimson lettering",
      "Relaxed unisex fit",
      "Pre-shrunk fabric",
      "Machine wash cold, inside out",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Midnight Navy", hex: "#1B2B4B", img: heroTeeJesusReasonNavy },
      { name: "Classic Black", hex: "#141414", img: teeJesusReasonBlack },
    ],
    inStock: true,
    stockCount: 40,
    isFeatured: true,
    isNewArrival: true,
    badge: "Scripture Series",
  },
  {
    id: "luke-2-11-savior-is-born-tee",
    name: "A Savior Is Born (Luke 2:11) T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Scripture + Christmas Edition",
    price: "₹699",
    originalPrice: "₹999",
    note: "220 GSM cotton · Luke 2:11 botanical panels",
    description:
      "Editorial four-panel Christmas design featuring the star of Bethlehem, shepherds, manger, and evergreens with Luke 2:11 scripture.",
    img: heroTeeSaviorBornBlack,
    details: [
      "220 GSM heavyweight combed cotton",
      "Fine-detail gold & sepia panel artwork",
      "Available in Classic Black and Chalk White",
      "Pre-shrunk unisex crewneck",
      "Machine wash cold, inside out",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Classic Black", hex: "#141414", img: heroTeeSaviorBornBlack },
      { name: "Chalk White", hex: "#FFFFFF", img: teeSaviorBornWhite },
    ],
    inStock: true,
    stockCount: 46,
    isFeatured: true,
    isNewArrival: true,
    badge: "Scripture Series",
  },
  {
    id: "festive-quad-merry-christmas-tee",
    name: "Festive Quartet Merry Christmas T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Christmas",
    price: "₹499",
    originalPrice: "₹699",
    note: "100% combed cotton · Gingerbread, Santa, Tree & Snowman",
    description:
      "Playful four-card holiday graphic featuring a gingerbread man, Santa Claus, decorated Christmas tree, and snowman with 'Merry Christmas' script.",
    img: heroTeeFestiveQuadWhite,
    details: [
      "100% soft combed cotton",
      "Crisp full-color holiday panel print",
      "Relaxed unisex crewneck fit",
      "Pre-shrunk fabric",
      "Machine wash cold",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Chalk White", hex: "#FFFFFF", img: heroTeeFestiveQuadWhite },
      { name: "Crimson Red", hex: "#B91C1C", img: heroTeeFestiveQuadRed },
      { name: "Classic Black", hex: "#141414", img: teeFestiveQuadBlack },
    ],
    inStock: true,
    stockCount: 36,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "today-in-david-savior-tee",
    name: "Today in the Town of David Savior T-Shirt",
    category: "Christmas Tees",
    department: "Unisex",
    subCategory: "Scripture + Christmas Edition",
    price: "₹999",
    originalPrice: "₹1,299",
    note: "100% combed cotton · Monochrome Luke 2:11 engraving",
    description:
      "Minimalist monochrome Bethlehem star and manger illustration paired with Luke 2:11 — 'Today in the town of David a Savior has been born to you.'",
    img: heroTeeTownOfDavidWhite,
    details: [
      "100% premium combed organic cotton",
      "Etched monochrome charcoal artwork",
      "Clean relaxed crewneck silhouette",
      "Pre-shrunk fabric",
      "Machine wash cold, air dry in shade",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Chalk White", hex: "#FFFFFF", img: heroTeeTownOfDavidWhite }],
    inStock: true,
    stockCount: 40,
    isFeatured: true,
    isNewArrival: true,
    badge: "Scripture Series",
  },
  {
    id: "remain-in-me-john-15-5-led-frame",
    name: "Remain in Me — John 15:5 LED Photo Frame",
    category: "LED Photo Frame",
    department: "Accessories",
    subCategory: "LED Frames",
    price: "₹900",
    originalPrice: "₹1,100",
    note: "Scripture LED photo frame",
    description: "A scripture-inspired LED photo frame featuring the artwork 'If You Remain in Me' from John 15:5.",
    img: ledRemain,
    images: [ledRemain],
    details: ["Frame size selected at checkout"],
    sizes: LED_FRAME_VARIANTS.map((variant) => variant.size),
    variants: LED_FRAME_VARIANTS,
    colors: [{ name: "LED Frame", hex: "#C9A25D", img: ledRemain }],
    inStock: true,
    stockCount: LED_FRAME_VARIANTS.length,
    isFeatured: true,
    isNewArrival: true,
    badge: "LED Frame",
  },
  {
    id: "secret-place-presence-led-frame",
    name: "Secret Place of His Presence LED Photo Frame",
    category: "LED Photo Frame",
    department: "Accessories",
    subCategory: "LED Frames",
    price: "₹900",
    originalPrice: "₹1,100",
    note: "Psalm 91:1 LED photo frame",
    description: "A scripture-inspired LED photo frame featuring the Secret Place of His Presence artwork.",
    img: ledSecretPlace,
    images: [ledSecretPlace],
    details: ["Frame size selected at checkout"],
    sizes: LED_FRAME_VARIANTS.map((variant) => variant.size),
    variants: LED_FRAME_VARIANTS,
    colors: [{ name: "LED Frame", hex: "#C9A25D", img: ledSecretPlace }],
    inStock: true,
    stockCount: LED_FRAME_VARIANTS.length,
    isFeatured: true,
    isNewArrival: true,
    badge: "LED Frame",
  },
  {
    id: "i-am-the-door-john-10-9-led-frame",
    name: "I Am the Door — John 10:9 LED Photo Frame",
    category: "LED Photo Frame",
    department: "Accessories",
    subCategory: "LED Frames",
    price: "₹900",
    originalPrice: "₹1,100",
    note: "Scripture LED photo frame",
    description: "A scripture-inspired LED photo frame featuring 'I Am the Door' from John 10:9.",
    img: ledDoor,
    images: [ledDoor],
    details: ["Frame size selected at checkout"],
    sizes: LED_FRAME_VARIANTS.map((variant) => variant.size),
    variants: LED_FRAME_VARIANTS,
    colors: [{ name: "LED Frame", hex: "#C9A25D", img: ledDoor }],
    inStock: true,
    stockCount: LED_FRAME_VARIANTS.length,
    isFeatured: true,
    isNewArrival: true,
    badge: "LED Frame",
  },
  {
    id: "my-sheep-listen-john-10-27-led-frame",
    name: "My Sheep Listen to My Voice — John 10:27 LED Photo Frame",
    category: "LED Photo Frame",
    department: "Accessories",
    subCategory: "LED Frames",
    price: "₹900",
    originalPrice: "₹1,100",
    note: "Scripture LED photo frame",
    description: "A scripture-inspired LED photo frame featuring 'My Sheep Listen to My Voice' from John 10:27.",
    img: ledSheep,
    images: [ledSheep],
    details: ["Frame size selected at checkout"],
    sizes: LED_FRAME_VARIANTS.map((variant) => variant.size),
    variants: LED_FRAME_VARIANTS,
    colors: [{ name: "LED Frame", hex: "#C9A25D", img: ledSheep }],
    inStock: true,
    stockCount: LED_FRAME_VARIANTS.length,
    isFeatured: true,
    isNewArrival: true,
    badge: "LED Frame",
  },
  {
    id: "my-help-comes-psalm-121-led-frame",
    name: "My Help Comes from the Lord — Psalm 121:1–2 LED Photo Frame",
    category: "LED Photo Frame",
    department: "Accessories",
    subCategory: "LED Frames",
    price: "₹900",
    originalPrice: "₹1,100",
    note: "Scripture LED photo frame",
    description: "A scripture-inspired LED photo frame featuring Psalm 121:1–2, 'My Help Comes from the Lord.'",
    img: ledHelp,
    images: [ledHelp],
    details: ["Frame size selected at checkout"],
    sizes: LED_FRAME_VARIANTS.map((variant) => variant.size),
    variants: LED_FRAME_VARIANTS,
    colors: [{ name: "LED Frame", hex: "#C9A25D", img: ledHelp }],
    inStock: true,
    stockCount: LED_FRAME_VARIANTS.length,
    isFeatured: true,
    isNewArrival: true,
    badge: "LED Frame",
  },
  ...[
    { id: "regular-frame-1", name: "Classic Solid Wood Frame — Edition I", price: "₹799", video: frameVideo1 },
    { id: "regular-frame-2", name: "Classic Solid Wood Frame — Edition II", price: "₹849", video: frameVideo2 },
    { id: "regular-frame-3", name: "Classic Solid Wood Frame — Edition III", price: "₹899", video: frameVideo3 },
    { id: "regular-frame-4", name: "Classic Solid Wood Frame — Edition IV", price: "₹949", video: frameVideo4 },
    { id: "regular-frame-5", name: "Classic Solid Wood Frame — Edition V", price: "₹999", video: frameVideo5 },
  ].map((frame) => ({
    id: frame.id,
    name: frame.name,
    category: "Regular Photo Frame",
    department: "Accessories" as const,
    subCategory: "Regular Frames",
    price: "₹500",
    originalPrice: "₹700",
    note: "Handcrafted solid wood · Crystal-clear gallery glass",
    description:
      "Handcrafted solid wood photo frame with archival mat board and crystal-clear glass, made for timeless faith and family keepsakes.",
    img: "",
    video: frame.video,
    details: [
      "Seasoned solid wood frame",
      "Crystal-clear protective glass front",
      "Tabletop easel & wall-mount ready",
      "Archival acid-free backing",
    ],
    sizes: REGULAR_FRAME_VARIANTS.map((variant) => variant.size),
    variants: REGULAR_FRAME_VARIANTS,
    colors: [
      { name: "Natural Oak", hex: "#C89B6E" },
      { name: "Dark Walnut", hex: "#432818" },
    ],
    inStock: true,
    stockCount: 25,
    isFeatured: false,
    isNewArrival: true,
    badge: "Regular Frame",
  })),
];

export const INITIAL_SETTINGS: StoreSettings = {
  brandName: "Threads of Eden",
  brandTagline: "Woven with Purpose. Inspired by Grace.",
  hero: {
    titleLine1: "Woven with",
    titleLine2: "Purpose & Grace",
    subtitle:
      "More than clothing, we believe every thread can carry meaning. Bringing together modern clothing and accessories with timeless values, creating pieces inspired by faith, purpose, and the beauty of God’s creation.",
    eyebrow: "THREADS OF EDEN",
    ctaText: "Explore The Collection",
    ctaLink: "/shop",
    imageUrl:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1800&auto=format&fit=crop&q=85",
    videoUrl: "/hero-video.mp4",
  },
  announcement: {
    enabled: true,
    text: "Woven with Purpose. Inspired by Grace. · Wear your story. Walk in grace.",
  },
  marqueeItems: [
    "Woven with Purpose · Inspired by Grace",
    "Every thread tells a story",
    "Wear your story · Walk in grace",
    "Made with Purpose & Heart",
    "Reflect His Goodness",
    "Timeless Faith & Modern Style",
    "Ephesians 2:10 · Colossians 3:23",
  ],
  contact: {
    email: "concierge@threadandroots.com",
    phone: "+91 8296330746",
    address: "124 Indiranagar 100ft Road, Bangalore / Business Bay, Dubai",
  },
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-84920",
    customerName: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "+91 98450 12345",
    address: "Penthouse 4B, UB City Tower, Vittal Mallya Road",
    city: "Bangalore",
    pincode: "560001",
    items: [
      {
        productId: "signature-mercerized-polo",
        name: "Everyday Kids Polo T-Shirt",
        price: "₹899",
        quantity: 2,
        size: "8-9Y",
        color: "Ocean Blue",
        img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&auto=format&fit=crop&q=80",
      },
      {
        productId: "heavyweight-oversized-tee",
        name: "Play-All-Day Oversized T-Shirt",
        price: "₹799",
        quantity: 1,
        size: "6-7Y",
        color: "Chalk White",
        img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=80",
      },
    ],
    subtotal: 2597,
    tax: 467,
    shipping: 0,
    total: 3064,
    paymentMethod: "razorpay",
    status: "Processing",
    createdAt: "2026-11-13T10:45:00.000Z",
  },
  {
    id: "ORD-84918",
    customerName: "Rohan Varma",
    email: "rohan.v@example.com",
    phone: "+91 99011 54321",
    address: "Villa 12, Palm Meadows, Whitefield",
    city: "Bangalore",
    pincode: "560066",
    items: [
      {
        productId: "knit-fine-gauge-polo",
        name: "Little Explorer Striped Polo",
        price: "₹999",
        quantity: 1,
        size: "10-11Y",
        color: "Berry Stripe",
        img: "https://images.unsplash.com/photo-1625910513413-7e5c545f949c?w=400&auto=format&fit=crop&q=80",
      },
    ],
    subtotal: 999,
    tax: 180,
    shipping: 0,
    total: 1179,
    paymentMethod: "razorpay",
    status: "Shipped",
    createdAt: "2026-11-12T16:20:00.000Z",
  },
  {
    id: "ORD-84912",
    customerName: "Priya Nair",
    email: "priya.nair@example.com",
    phone: "+91 98200 87654",
    address: "Flat 802, Ocean Crest, Bandra West",
    city: "Mumbai",
    pincode: "400050",
    items: [
      {
        productId: "supima-luxury-crewneck",
        name: "Classic Round Neck T-Shirt",
        price: "₹699",
        quantity: 2,
        size: "4-5Y",
        color: "Berry Pink",
        img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&auto=format&fit=crop&q=80",
      },
      {
        productId: "minimalist-waffle-henley",
        name: "Merry & Bright Christmas T-Shirt",
        price: "₹899",
        quantity: 1,
        size: "4-5Y",
        color: "Christmas Red",
        img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&auto=format&fit=crop&q=80",
      },
    ],
    subtotal: 2297,
    tax: 413,
    shipping: 0,
    total: 2710,
    paymentMethod: "cod",
    status: "Delivered",
    createdAt: "2026-11-10T11:15:00.000Z",
  },
];

/* ----------------- Storage Helper Functions ----------------- */

const PRODUCTS_KEY = "thread_roots_products_v23";
const CATEGORIES_KEY = "thread_roots_categories_v6";
const SETTINGS_KEY = "thread_roots_settings_v7";
const ORDERS_KEY = "thread_roots_orders_v3";

export function getStoredProducts(): Product[] {
  if (typeof window === "undefined") return INITIAL_PRODUCTS;
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return applyOfficialCatalogMetadata(mergeCanonicalProducts(parsed));
      }
    }
    // Clean legacy product caches
    [
      "thread_roots_products_v22",
      "thread_roots_products_v21",
      "thread_roots_products_v20",
      "thread_roots_products_v19",
      "thread_roots_products_v18",
      "thread_roots_products_v17",
      "thread_roots_products_v16",
      "thread_roots_products_v15",
      "thread_roots_products_v14",
      "thread_roots_products_v13",
      "thread_roots_products_v12",
      "thread_roots_products_v11",
      "thread_roots_products_v10",
      "thread_roots_products_v9",
      "thread_roots_products_v8",
      "thread_roots_products_v7",
      "thread_roots_products_v6",
      "thread_roots_products_v5",
      "thread_roots_products_v4",
      "thread_roots_products_v3",
      "arovia_apparel_products_v2",
    ].forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch (_) {}
    });
    saveStoredProducts(INITIAL_PRODUCTS);
  } catch (e) {
    console.error("Error reading stored products:", e);
  }
  return INITIAL_PRODUCTS;
}

export function saveStoredProducts(products: Product[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent("thread_roots_store_updated", { detail: { type: "products" } }));
  } catch (e) {
    console.error("Error saving products:", e);
  }
}

export function getStoredCategories(): string[] {
  if (typeof window === "undefined") return INITIAL_CATEGORIES;
  try {
    const raw = localStorage.getItem(CATEGORIES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const requiredCategories = [
          "Oversized T-Shirts",
          "Christmas Tees",
          "Men T-Shirts",
          "Kids T-Shirts",
          "Women T-Shirts",
          "Unisex Hoodie",
          "Photo Frames",
        ];
        const hasAllRequired = requiredCategories.every((cat) => parsed.includes(cat));
        if (hasAllRequired) return parsed;
      }
    }
    saveStoredCategories(INITIAL_CATEGORIES);
  } catch (e) {
    console.error("Error reading stored categories:", e);
  }
  return INITIAL_CATEGORIES;
}

export function saveStoredCategories(categories: string[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    window.dispatchEvent(new CustomEvent("thread_roots_store_updated", { detail: { type: "categories" } }));
  } catch (e) {
    console.error("Error saving categories:", e);
  }
}

export function getStoredSettings(): StoreSettings {
  if (typeof window === "undefined") return INITIAL_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (
          parsed.brandTagline?.includes("Little styles") ||
          parsed.hero?.titleLine2?.includes("little movers")
        ) {
          saveStoredSettings(INITIAL_SETTINGS);
          return INITIAL_SETTINGS;
        }
        return {
          ...INITIAL_SETTINGS,
          ...parsed,
          hero: {
            ...INITIAL_SETTINGS.hero,
            ...(parsed.hero || {}),
          },
          announcement: {
            ...INITIAL_SETTINGS.announcement,
            ...(parsed.announcement || {}),
          },
          contact: {
            ...INITIAL_SETTINGS.contact,
            ...(parsed.contact || {}),
          },
          marqueeItems:
            Array.isArray(parsed.marqueeItems) && parsed.marqueeItems.length > 0
              ? parsed.marqueeItems
              : INITIAL_SETTINGS.marqueeItems,
        };
      }
    }
    saveStoredSettings(INITIAL_SETTINGS);
  } catch (e) {
    console.error("Error reading stored settings:", e);
  }
  return INITIAL_SETTINGS;
}

export function saveStoredSettings(settings: StoreSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new CustomEvent("thread_roots_store_updated", { detail: { type: "settings" } }));
  } catch (e) {
    console.error("Error saving settings:", e);
  }
}

export function getStoredOrders(): Order[] {
  if (typeof window === "undefined") return INITIAL_ORDERS;
  try {
    const raw = localStorage.getItem(ORDERS_KEY) || localStorage.getItem("arovia_apparel_orders_v2");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error("Error reading stored orders:", e);
  }
  return INITIAL_ORDERS;
}

export function saveStoredOrders(orders: Order[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    window.dispatchEvent(new CustomEvent("thread_roots_store_updated", { detail: { type: "orders" } }));
  } catch (e) {
    console.error("Error saving orders:", e);
  }
}

export function resetStoreToDefaults(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(PRODUCTS_KEY);
    localStorage.removeItem(CATEGORIES_KEY);
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(ORDERS_KEY);
    localStorage.removeItem("arovia_apparel_products_v2");
    localStorage.removeItem("arovia_apparel_categories_v2");
    localStorage.removeItem("arovia_apparel_settings_v2");
    localStorage.removeItem("arovia_apparel_orders_v2");
    saveStoredProducts(INITIAL_PRODUCTS);
    saveStoredCategories(INITIAL_CATEGORIES);
    saveStoredSettings(INITIAL_SETTINGS);
    saveStoredOrders(INITIAL_ORDERS);
    window.dispatchEvent(new CustomEvent("thread_roots_store_updated", { detail: { type: "reset" } }));
  } catch (e) {
    console.error("Error resetting store:", e);
  }
}
