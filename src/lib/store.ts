import design21 from "@/assets/Christmas designs/21.png";
import design22 from "@/assets/Christmas designs/22.png";
import design23 from "@/assets/Christmas designs/23.png";
import design24 from "@/assets/Christmas designs/24.png";
import design25 from "@/assets/Christmas designs/25.png";
import designHolyNight from "@/assets/Christmas designs/holy night.png";
import designKidsHoHo from "@/assets/Christmas designs/kids ho ho.png";
import designUnisex from "@/assets/Christmas designs/unisex.png";
import modelRed from "@/assets/model-red.jpg";
import modelBlack from "@/assets/model-black.jpg";
import modelFaithBlack from "@/assets/model-faith-black.jpg";

export interface ProductColor {
  name: string;
  hex: string;
  img?: string;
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
  images?: string[];
  colorImages?: Record<string, string>;
  details: string[];
  sizes: string[];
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
  "Oversized T-Shirts",
  "Men T-Shirts",
  "Women T-Shirts",
  "Kids T-Shirts",
  "Unisex Hoodie",
  "Photo Frames",
];

export const INITIAL_PRODUCTS: Product[] = [
  // --- Oversized T-Shirts (Designs from Christmas designs folder) ---
  {
    id: "holy-night-oversized-tee",
    name: "Holy Night Nativity Oversized T-Shirt",
    category: "Oversized T-Shirts",
    department: "Unisex",
    subCategory: "Oversized",
    price: "₹999",
    originalPrice: "₹1,499",
    note: "240 GSM heavy combed cotton · Drop shoulder oversized fit",
    description:
      "A modern boxy oversized devotional tee featuring the peaceful Bethlehem nativity silhouette. Tailored with dropped shoulders and a heavy 240 GSM organic combed cotton jersey that maintains its structure all day.",
    img: designHolyNight,
    details: [
      "240 GSM heavy combed organic cotton",
      "Streetwear drop-shoulder relaxed boxy fit",
      "High-definition soft-touch Bethlehem nativity art",
      "Thick shape-holding ribbed crewneck collar",
      "Pre-shrunk fabric to retain shape across washes",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Chalk White", hex: "#FFFFFF", img: designHolyNight },
      { name: "Festive Crimson", hex: "#9E2A2B", img: design21 },
      { name: "Forest Pine", hex: "#1C3F24", img: design24 },
    ],
    inStock: true,
    stockCount: 45,
    isFeatured: true,
    isNewArrival: true,
    badge: "Oversized Fit",
  },
  {
    id: "joy-to-world-oversized-tee",
    name: "Joy to the World Nativity Oversized T-Shirt",
    category: "Oversized T-Shirts",
    department: "Unisex",
    subCategory: "Oversized",
    price: "₹999",
    originalPrice: "₹1,499",
    note: "Boxy streetwear fit · 240 GSM heavy cotton",
    description:
      "Proclaim the glad tidings in a relaxed streetwear silhouette. Crafted with premium heavyweight cotton, dropped shoulder hems, and vibrant holiday nativity ornament artwork.",
    img: modelFaithBlack,
    details: [
      "100% heavy combed cotton jersey (240 GSM)",
      "Roomy boxy oversized fit with relaxed drape",
      "Vibrant festive lettering with detailed nativity ornament",
      "Reinforced twin-needle stitching",
      "Machine wash cold inside out",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Midnight Black", hex: "#141414", img: modelFaithBlack },
      { name: "Deep Cranberry", hex: "#8A1822", img: modelRed },
      { name: "Pure White", hex: "#FFFFFF", img: designUnisex },
    ],
    inStock: true,
    stockCount: 40,
    isFeatured: true,
    isNewArrival: true,
    badge: "Oversized Fit",
  },
  {
    id: "glory-to-god-oversized-tee",
    name: "Glory to God Luke 2:14 Oversized T-Shirt",
    category: "Oversized T-Shirts",
    department: "Men",
    subCategory: "Oversized",
    price: "₹999",
    originalPrice: "₹1,499",
    note: "Collegiate relaxed fit · Pine trees & star",
    description:
      "Inspired by the angelic proclamation in Luke 2:14. Styled in an effortless oversized streetwear silhouette with evergreen pine tree silhouettes and the shining Bethlehem star.",
    img: modelRed,
    details: [
      "240 GSM heavyweight combed organic cotton",
      "Drop-shoulder oversized comfort drape",
      "Screen-printed Luke 2:14 scripture and Bethlehem star",
      "Seamless ribbed neckline with neck tape reinforcement",
      "Machine washable cold",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Festive Red", hex: "#9E2A2B", img: modelRed },
      { name: "Obsidian Black", hex: "#141414", img: modelBlack },
      { name: "Crisp White", hex: "#FFFFFF", img: design24 },
    ],
    inStock: true,
    stockCount: 36,
    isFeatured: true,
    isNewArrival: true,
    badge: "Luke 2:14",
  },
  {
    id: "good-news-oversized-tee",
    name: "Good News Great Joy Oversized T-Shirt",
    category: "Oversized T-Shirts",
    department: "Men",
    subCategory: "Oversized",
    price: "₹999",
    originalPrice: "₹1,499",
    note: "Drop shoulder streetwear cut · Luke 2:10",
    description:
      "'Good news. Great joy. — Luke 2:10.' A bold modern oversized tee pairing timeless scripture with festive evergreen illustrations and gold accents.",
    img: modelBlack,
    details: [
      "240 GSM heavy combed organic cotton",
      "Roomy boxy cut with dropped shoulders",
      "High-definition holiday typography and evergreen trees",
      "Colorfast eco-friendly inks",
      "Machine washable",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Obsidian Black", hex: "#141414", img: modelBlack },
      { name: "Mulled Wine", hex: "#4E121D", img: modelRed },
      { name: "Bright White", hex: "#FFFFFF", img: design25 },
    ],
    inStock: true,
    stockCount: 35,
    isFeatured: true,
    isNewArrival: true,
    badge: "Luke 2:10",
  },

  // --- Official Christmas Collection Designs ---
  {
    id: "xmas-holy-night-tee",
    name: "Holy Night Nativity Christmas T-Shirt",
    category: "Women T-Shirts",
    department: "Women",
    subCategory: "Christmas",
    price: "₹899",
    originalPrice: "₹1,299",
    note: "100% combed cotton · Nativity silhouette print",
    description:
      "Celebrate the peace and wonder of Christmas with this serene Holy Night t-shirt. Features a starlit Bethlehem nativity scene silhouette with watercolor backdrop and flowing script.",
    img: designHolyNight,
    details: [
      "100% premium combed organic cotton",
      "High-definition soft-touch nativity artwork",
      "Flattering relaxed crewneck fit",
      "Pre-shrunk fabric to maintain size and shape",
      "Machine wash cold, air dry in shade",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Chalk White", hex: "#FFFFFF", img: designHolyNight },
      { name: "Festive Red", hex: "#9E2A2B", img: design21 },
      { name: "Forest Pine", hex: "#1C3F24", img: design24 },
    ],
    inStock: true,
    stockCount: 45,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "xmas-kids-ho-ho-tee",
    name: "Kids' Ho Ho Ho 3D Festive T-Shirt",
    category: "Kids T-Shirts",
    department: "Kids",
    subCategory: "Christmas",
    price: "₹799",
    originalPrice: "₹1,099",
    note: "3D plush print · Santa hat & reindeer antlers",
    description:
      "An ultra-cheerful Christmas tee for kids featuring tactile 3D-effect 'HO HO HO' lettering with a Santa hat, reindeer antlers, and winter snowflakes. Made with soft cotton for all-day festive comfort.",
    img: modelRed,
    details: [
      "Ultra-soft 100% ring-spun cotton jersey",
      "Vibrant 3D-effect plush holiday lettering",
      "Ribbed neckline with double-stitched durability",
      "Gentle on sensitive skin and itch-free tagless neck",
      "Machine washable",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    colors: [
      { name: "Holiday Red", hex: "#9E2A2B", img: modelRed },
      { name: "Midnight Black", hex: "#141414", img: modelBlack },
      { name: "Snow White", hex: "#FFFFFF", img: designKidsHoHo },
    ],
    inStock: true,
    stockCount: 50,
    isFeatured: true,
    isNewArrival: true,
    badge: "Kids Favorite",
  },
  {
    id: "xmas-joy-to-the-world-tee",
    name: "Joy to the World Nativity Christmas T-Shirt",
    category: "Men T-Shirts",
    department: "Men",
    subCategory: "Christmas",
    price: "₹899",
    originalPrice: "₹1,299",
    note: "Devotional scripture tee · Nativity ornament design",
    description:
      "Proclaim the glad tidings with this bold 'Joy to the World' Christian Christmas tee. Features a Christmas ornament framing the holy nativity scene, accented with stars and evergreen boughs.",
    img: modelFaithBlack,
    details: [
      "100% combed cotton jersey",
      "Vibrant festive lettering with detailed nativity ornament",
      "Reinforced shoulder-to-shoulder taping for durability",
      "Breathable, lightweight, and pre-washed for softness",
      "Machine washable cold",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Midnight Black", hex: "#141414", img: modelFaithBlack },
      { name: "Deep Cranberry", hex: "#8A1822", img: modelRed },
      { name: "Pure White", hex: "#FFFFFF", img: designUnisex },
    ],
    inStock: true,
    stockCount: 40,
    isFeatured: true,
    isNewArrival: true,
    badge: "Christmas Edition",
  },
  {
    id: "xmas-jesus-reason-season-tee",
    name: "Jesus The Reason For The Season Christmas T-Shirt",
    category: "Women T-Shirts",
    department: "Women",
    subCategory: "Christmas",
    price: "₹849",
    originalPrice: "₹1,199",
    note: "Festive typography · Candy canes & holiday ornament",
    description:
      "Keep Christ at the center of Christmas celebrations with this cheerful, pattern-filled 'Jesus The Reason For The Season' tee. Styled with festive plaid, candy cane stripes, and holly accents.",
    img: design21,
    details: [
      "Super-soft combed cotton jersey",
      "Rich, colorful holiday typography print",
      "Tailored feminine drape with comfortable neckline",
      "Colorfast and durable through multiple washes",
      "Machine washable",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Pure White", hex: "#FFFFFF", img: design21 },
      { name: "Berry Scarlet", hex: "#9E2A2B", img: design22 },
      { name: "Warm Cream", hex: "#F5EFE6", img: designHolyNight },
    ],
    inStock: true,
    stockCount: 35,
    isFeatured: true,
    isNewArrival: true,
    badge: "Faith Bestseller",
  },
  {
    id: "xmas-santa-voyage-red-tee",
    name: "Santa's Voyage Festive Red Kids T-Shirt",
    category: "Kids T-Shirts",
    department: "Kids",
    subCategory: "Christmas",
    price: "₹799",
    originalPrice: "₹1,099",
    note: "Vibrant festive red · Santa in boat holiday graphic",
    description:
      "A whimsical holiday tee in rich Christmas red showing Santa Claus on a cheerful winter boat voyage. Designed for holiday play, family dinners, and Christmas morning joy.",
    img: design22,
    details: [
      "100% soft breathable cotton jersey in vibrant Christmas Red",
      "Durable screen print that stays bright wash after wash",
      "Flexible round neck with shape-retaining ribbing",
      "Comfortable regular fit for kids on the move",
      "Machine wash cold",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    colors: [
      { name: "Christmas Red", hex: "#D62828", img: design22 },
      { name: "Pine Green", hex: "#1C3F24", img: design24 },
      { name: "Snow White", hex: "#FFFFFF", img: designKidsHoHo },
    ],
    inStock: true,
    stockCount: 42,
    isFeatured: true,
    isNewArrival: true,
    badge: "Holiday Red",
  },
  {
    id: "xmas-winter-panda-snowman-tee",
    name: "Winter Panda & Snowman Kids Holiday T-Shirt",
    category: "Kids T-Shirts",
    department: "Kids",
    subCategory: "Christmas",
    price: "₹799",
    originalPrice: "₹1,099",
    note: "Playful winter pals · Knitted sweater panda & snowman",
    description:
      "Double the holiday smiles with this charming tee featuring a friendly winter panda wearing a beanie and knit sweater waving next to a smiling snowman under a 'Merry Christmas' banner.",
    img: design23,
    details: [
      "100% premium breathable cotton",
      "Cute high-resolution illustrated graphic",
      "Comfortable everyday fit designed for active playtime",
      "Resistant to fading and cracking",
      "Machine washable",
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    colors: [
      { name: "Pure White", hex: "#FFFFFF", img: design23 },
      { name: "Pine Green", hex: "#1C3F24", img: design24 },
      { name: "Holiday Red", hex: "#E63946", img: design22 },
    ],
    inStock: true,
    stockCount: 38,
    isFeatured: true,
    isNewArrival: true,
    badge: "Cute Holiday",
  },
  {
    id: "xmas-glory-to-god-luke-tee",
    name: "Glory to God Scripture Christmas T-Shirt",
    category: "Men T-Shirts",
    department: "Men",
    subCategory: "Christmas",
    price: "₹899",
    originalPrice: "₹1,299",
    note: "Luke 2:14 scripture · Gold Bethlehem star & pine trees",
    description:
      "Inspired by the angelic hymn in Luke 2:14: 'Glory to God in the highest, and on earth peace, good will toward men.' Clean evergreen pine silhouettes topped with a radiant Bethlehem star.",
    img: modelRed,
    details: [
      "100% combed ringspun cotton for superior hand-feel",
      "Devotional Luke 2:14 scripture and Bethlehem star print",
      "Tailored crewneck with seamless collar",
      "Pre-shrunk fabric to prevent post-wash shrinkage",
      "Machine washable",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Festive Red", hex: "#9E2A2B", img: modelRed },
      { name: "Midnight Black", hex: "#141414", img: modelBlack },
      { name: "Crisp White", hex: "#FFFFFF", img: design24 },
    ],
    inStock: true,
    stockCount: 36,
    isFeatured: true,
    isNewArrival: true,
    badge: "Luke 2:14",
  },
  {
    id: "xmas-good-news-great-joy-tee",
    name: "Good News Great Joy Christian Christmas T-Shirt",
    category: "Men T-Shirts",
    department: "Men",
    subCategory: "Christmas",
    price: "₹899",
    originalPrice: "₹1,299",
    note: "Luke 2:10 scripture · Evergreen trees & festive typography",
    description:
      "'Good news. Great joy. — Luke 2:10.' A spirited festive design blending timeless Scripture with joyful evergreen holiday aesthetics and gold lettering.",
    img: modelBlack,
    details: [
      "100% fine cotton jersey with vintage-soft wash",
      "High-definition holiday typography and evergreen trees",
      "Classic regular fit suitable for layering or standalone wear",
      "Colorfast eco-friendly inks",
      "Machine washable",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Obsidian Black", hex: "#141414", img: modelBlack },
      { name: "Mulled Wine", hex: "#4E121D", img: modelRed },
      { name: "Bright White", hex: "#FFFFFF", img: design25 },
    ],
    inStock: true,
    stockCount: 32,
    isFeatured: true,
    isNewArrival: true,
    badge: "Luke 2:10",
  },

  // --- Unisex Hoodie ---
  {
    id: "xmas-nativity-fleece-hoodie",
    name: "Christmas Nativity Classic Heavyweight Fleece Hoodie",
    category: "Unisex Hoodie",
    department: "Unisex",
    subCategory: "Hoodies",
    price: "₹1,899",
    originalPrice: "₹2,599",
    note: "420 GSM brushed winter fleece · Nativity ornament design",
    description:
      "Designed for cold winter nights and church celebrations. Heavyweight 420 GSM cotton fleece with double-layered hood, kangaroo pouch pocket, and the iconic Joy to the World nativity ornament artwork.",
    img: modelFaithBlack,
    details: [
      "420 GSM heavy brushed thermal fleece",
      "Double-lined hood with braided drawstrings",
      "Roomy kangaroo pouch pocket",
      "Ribbed cuffs and waistband for snug warmth",
      "Machine washable",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Midnight Black", hex: "#141414", img: modelFaithBlack },
      { name: "Mulled Crimson", hex: "#8A1822", img: modelRed },
      { name: "Snow White", hex: "#FFFFFF", img: designUnisex },
    ],
    inStock: true,
    stockCount: 28,
    isFeatured: true,
    isNewArrival: true,
    badge: "Heavyweight Fleece",
  },
  // LED Photo Frame Collection
  {
    id: "led-acrylic-glow-frame",
    name: "Custom Illuminated LED Acrylic Photo Frame",
    category: "LED Photo Frame",
    department: "Unisex",
    subCategory: "Acrylic LED",
    price: "₹1,299",
    originalPrice: "₹1,799",
    note: "Warm LED backlight · Edge-lit crystal acrylic",
    description:
      "Turn your cherished memories and faith verses into glowing art. Features premium crystal-clear acrylic with warm white LED edge illumination, custom wooden base, and USB power switch.",
    img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1000&auto=format&fit=crop&q=85",
    details: [
      "Edge-lit optical acrylic sheet for crystal-clear clarity",
      "Warm ambient LED base with low power consumption",
      "USB plug & play with convenient in-line power switch",
      "Custom engraved or printed devotional quotes and photos",
      "Scratch-resistant polished finish",
    ],
    sizes: ["6x8 inch", "8x10 inch", "10x12 inch"],
    colors: [
      { name: "Warm Glow", hex: "#FFE6AA" },
      { name: "Cool White", hex: "#F0F4F8" },
      { name: "Golden Amber", hex: "#FFBF69" },
    ],
    inStock: true,
    stockCount: 25,
    isFeatured: true,
    badge: "Trending",
  },
  {
    id: "led-wooden-floating-frame",
    name: "Ambient Glow Wooden LED Tabletop Frame",
    category: "LED Photo Frame",
    department: "Unisex",
    subCategory: "Wooden LED",
    price: "₹1,499",
    originalPrice: "₹2,199",
    note: "Integrated LED halo · Handcrafted pine wood",
    description:
      "A warm ambient wooden tabletop photo frame with hidden halo lighting. Highlights your photos with a soft, reverent glow ideal for bedside tables and living room altars.",
    img: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=1000&auto=format&fit=crop&q=85",
    details: [
      "Natural seasoned pine wood frame with soft matte lacquer",
      "Concealed 3000K warm LED halo backlighting",
      "Dual display: sturdy tabletop easel and wall hanging bracket",
      "Low voltage USB powered (adapter included)",
      "Easy-swap magnetic photo mount backing",
    ],
    sizes: ["7x9 inch", "9x12 inch"],
    colors: [
      { name: "Natural Pine", hex: "#D4A373" },
      { name: "Walnut Dark", hex: "#582F0E" },
    ],
    inStock: true,
    stockCount: 18,
    isFeatured: true,
    badge: "New Arrival",
  },
  // Regular Photo Frame Collection
  {
    id: "classic-oak-gallery-frame",
    name: "Classic Solid Oak Gallery Photo Frame",
    category: "Regular Photo Frame",
    department: "Unisex",
    subCategory: "Oak Wood",
    price: "₹799",
    originalPrice: "₹1,199",
    note: "100% solid oak wood · Museum glass cover",
    description:
      "Timeless handcrafted solid oak frame with archival-grade mat board and anti-reflective glass. Perfect for showcasing family portraits, scripture quotes, and milestones.",
    img: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=1000&auto=format&fit=crop&q=85",
    details: [
      "Sustainably harvested 100% solid oak hardwood",
      "Ultra-clear 2mm polished glass face",
      "Acid-free bevel cut gallery white mat board",
      "Flexible swivel tabs for easy photo loading",
      "Includes both horizontal and vertical wall hangers",
    ],
    sizes: ["5x7 inch", "8x10 inch", "A4 (8.3x11.7)", "11x14 inch"],
    colors: [
      { name: "Natural Oak", hex: "#C29B38" },
      { name: "Espresso Black", hex: "#2B2625" },
      { name: "Rustic White", hex: "#F3EDE2" },
    ],
    inStock: true,
    stockCount: 34,
    isFeatured: true,
    badge: "Classic",
  },
  {
    id: "vintage-walnut-wall-frame",
    name: "Handcrafted Vintage Walnut Wood Frame",
    category: "Regular Photo Frame",
    department: "Unisex",
    subCategory: "Walnut Wood",
    price: "₹949",
    originalPrice: "₹1,399",
    note: "Deep profile bevel · Distressed vintage walnut",
    description:
      "An elegant vintage-inspired wall and tabletop frame made with sustainable seasoned walnut. Accented with brass hanging hardware and easy-open swivel tabs.",
    img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1000&auto=format&fit=crop&q=85",
    details: [
      "Handcrafted seasoned walnut wood with rich natural grain",
      "Deep dimensional bevel profile (25mm depth)",
      "Heavyweight moisture-resistant backboard",
      "Scratch-proof float glass front",
      "Hand-buffed antique wax finish",
    ],
    sizes: ["6x8 inch", "8x10 inch", "12x16 inch"],
    colors: [
      { name: "Dark Walnut", hex: "#432818" },
      { name: "Honey Teak", hex: "#99582A" },
    ],
    inStock: true,
    stockCount: 22,
    isFeatured: false,
    badge: "Handmade",
  },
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
    phone: "+91 (080) 4920-8800",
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

const PRODUCTS_KEY = "thread_roots_products_v10";
const CATEGORIES_KEY = "thread_roots_categories_v6";
const SETTINGS_KEY = "thread_roots_settings_v7";
const ORDERS_KEY = "thread_roots_orders_v3";

export function getStoredProducts(): Product[] {
  if (typeof window === "undefined") return INITIAL_PRODUCTS;
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const initialById = new Map(INITIAL_PRODUCTS.map((product) => [product.id, product]));
        const legacyBadIds = new Set([
          "psalm-23-shepherd-tee",
          "faith-can-move-mountains-tee",
          "a-savior-is-born-nativity-tee",
          "men-classic-polo",
          "men-minimal-crew",
          "kids-cozy-roundneck",
          "kids-festive-polo",
          "women-relaxed-crew",
          "women-elegant-polo",
          "minimalist-waffle-henley",
          "essential-supima-crewneck",
        ]);

        const filtered = parsed.filter(
          (p) => !legacyBadIds.has(p.id) && !p.name?.toLowerCase().includes("polo") && !p.category?.toLowerCase().includes("polo")
        );

        const updated = filtered.map((product) => {
          const initial = initialById.get(product.id);
          return {
            ...product,
            colors: initial?.colors || product.colors,
            category: initial?.category || product.category || "Men T-Shirts",
            name: initial?.name || product.name || "Apparel Item",
            price: initial?.price || product.price || "₹799",
            originalPrice: initial?.originalPrice || product.originalPrice,
            note: initial?.note || product.note || "",
            img: initial?.img || product.img,
            department: initial?.department || product.department,
            subCategory: initial?.subCategory || product.subCategory,
          };
        });

        // Ensure newly added initial products (like Oversized T-Shirts) are included
        const storedIds = new Set(updated.map((p) => p.id));
        const missingInitial = INITIAL_PRODUCTS.filter((p) => !storedIds.has(p.id));
        const merged = [...missingInitial, ...updated];
        saveStoredProducts(merged);
        return merged;
      }
    }
    // Clean legacy product caches
    [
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
