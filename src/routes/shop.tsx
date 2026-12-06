import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useEffect, useRef } from "react";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/lib/store";
import {
  Search,
  ShoppingBag,
  X,
  SlidersHorizontal,
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  Check,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Filter,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Apparel Catalog & Campaigns — Threads of Eden" },
      {
        name: "description",
        content:
          "Browse luxury Christmas tees, scripture apparel, men's, women's, and kids' t-shirts, and cozy hoodies crafted with purpose.",
      },
    ],
  }),
  component: ShopPage,
});

/* ------------------------------- Helper Functions ------------------------------- */

function getNumericPrice(priceStr: string): number {
  return parseInt(priceStr.replace(/[^0-9]/g, ""), 10) || 0;
}

function calculateDiscountPercent(priceStr: string, origStr?: string): number {
  if (!origStr) return 0;
  const p = getNumericPrice(priceStr);
  const orig = getNumericPrice(origStr);
  if (!orig || orig <= p) return 0;
  return Math.round(((orig - p) / orig) * 100);
}

// Normalized color family matching for filter checkboxes
const COLOR_FAMILIES = [
  { name: "White", hex: "#FFFFFF", matchKeywords: ["white", "snow", "chalk", "pure"] },
  { name: "Black", hex: "#111111", matchKeywords: ["black", "obsidian", "charcoal"] },
  { name: "Red", hex: "#9E2A2B", matchKeywords: ["red", "crimson", "burgundy", "berry", "scarlet", "wine", "cranberry"] },
  { name: "Green", hex: "#1C3F24", matchKeywords: ["green", "pine", "emerald", "forest", "fir"] },
  { name: "Cream", hex: "#F5EFE6", matchKeywords: ["cream", "oatmeal", "beige", "sand", "heather", "warm"] },
  { name: "Navy", hex: "#1C2A39", matchKeywords: ["navy", "blue", "midnight"] },
];

const STANDARD_CATEGORIES = [
  { id: "All", label: "All Products" },
  { id: "Christmas Tees", label: "Christmas Tees" },
  { id: "LED Photo Frame", label: "LED Photo Frames" },
  { id: "LED Frames", label: "LED Frames" },
  { id: "Regular Photo Frame", label: "Regular Photo Frames" },
  { id: "Regular Frames", label: "Regular Frames" },
  { id: "Oversized T-Shirts", label: "Oversized T-Shirts" },
  { id: "Scripture Tees", label: "Scripture Tees" },
  { id: "Men T-Shirts", label: "Men's T-Shirts" },
  { id: "Women T-Shirts", label: "Women's T-Shirts" },
  { id: "Kids T-Shirts", label: "Kids' T-Shirts" },
  { id: "Unisex Hoodie", label: "Unisex Hoodies" },
  { id: "Photo Frames", label: "Photo Frames" },
];

const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "under-800", label: "Under ₹800", min: 0, max: 799 },
  { id: "800-1000", label: "₹800 to ₹1,000", min: 800, max: 1000 },
  { id: "1000-1500", label: "₹1,000 to ₹1,500", min: 1000, max: 1500 },
  { id: "above-1500", label: "Above ₹1,500", min: 1501, max: Infinity },
];

const DISCOUNT_RANGES = [
  { id: "all", label: "All Discounts", min: 0 },
  { id: "30", label: "30% and above", min: 30 },
  { id: "40", label: "40% and above", min: 40 },
  { id: "50", label: "50% and above", min: 50 },
];

/* ------------------------------- Main Component ------------------------------- */

function ShopPage() {
  const { products } = useStore();

  // Filters State
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [selectedDiscount, setSelectedDiscount] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "discount" | "newest">("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Mobile Drawer & Sort Sheet State
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileSortOpen, setMobileSortOpen] = useState(false);
  const [mobileFilterTab, setMobileFilterTab] = useState<"category" | "dept" | "color" | "size" | "price" | "discount">("category");

  // Read URL query parameters on initial mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat) setSelectedCategory(cat);

    const dept = params.get("dept");
    if (dept) setSelectedDept(dept);

    const colorParam = params.get("color");
    if (colorParam) {
      setSelectedColors(colorParam.split(",").map((c) => c.trim()).filter(Boolean));
    }

    const sizeParam = params.get("size");
    if (sizeParam) {
      setSelectedSizes(sizeParam.split(",").map((s) => s.trim()).filter(Boolean));
    }

    const priceParam = params.get("price");
    if (priceParam) setSelectedPriceRange(priceParam);

    const discountParam = params.get("discount");
    if (discountParam) setSelectedDiscount(discountParam);

    const sortParam = params.get("sort");
    if (sortParam && ["featured", "price-asc", "price-desc", "discount", "newest"].includes(sortParam)) {
      setSortBy(sortParam as any);
    }

    const qParam = params.get("q");
    if (qParam) setSearchQuery(qParam);
  }, []);

  // Synchronize state changes to URL query parameters
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const params = new URLSearchParams();
    if (selectedCategory && selectedCategory !== "All") params.set("category", selectedCategory);
    if (selectedDept && selectedDept !== "All") params.set("dept", selectedDept);
    if (selectedColors.length > 0) params.set("color", selectedColors.join(","));
    if (selectedSizes.length > 0) params.set("size", selectedSizes.join(","));
    if (selectedPriceRange && selectedPriceRange !== "all") params.set("price", selectedPriceRange);
    if (selectedDiscount && selectedDiscount !== "all") params.set("discount", selectedDiscount);
    if (sortBy && sortBy !== "featured") params.set("sort", sortBy);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());

    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState(null, "", newUrl);
  }, [
    selectedCategory,
    selectedDept,
    selectedColors,
    selectedSizes,
    selectedPriceRange,
    selectedDiscount,
    sortBy,
    searchQuery,
  ]);

  // Lock body scroll when mobile drawers are open
  useEffect(() => {
    document.body.style.overflow = mobileFilterOpen || mobileSortOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFilterOpen, mobileSortOpen]);

  // Derived available sizes from products
  const allAvailableSizes = useMemo(() => {
    const sizeSet = new Set<string>();
    products.forEach((p) => {
      (p.sizes || []).forEach((s) => sizeSet.add(s));
    });
    // Order standard sizes first then kids sizes
    const standardOrder = ["XS", "S", "M", "L", "XL", "XXL", "2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"];
    return standardOrder.filter((s) => sizeSet.has(s));
  }, [products]);

  // Helper matchers
  const matchesCategory = (p: Product, cat: string): boolean => {
    if (cat === "All") return true;
    const pCat = (p.category || "").toLowerCase();
    const pSub = (p.subCategory || "").toLowerCase();
    const pBadge = (p.badge || "").toLowerCase();
    const pNote = (p.note || "").toLowerCase();
    const pName = (p.name || "").toLowerCase();

    if (cat === "Oversized T-Shirts" || cat === "Oversized" || cat === "Oversize") {
      return (
        pCat.includes("oversize") ||
        pSub.includes("oversize") ||
        pBadge.includes("oversize") ||
        pNote.includes("oversize") ||
        pName.includes("oversize")
      );
    }
    if (cat === "Christmas Tees") {
      return pCat.includes("christmas") || pSub.includes("christmas") || pBadge.includes("christmas") || pNote.includes("christmas");
    }
    if (cat === "Scripture Tees") {
      return (
        pSub.includes("faith") ||
        pBadge.includes("psalm") ||
        pBadge.includes("luke") ||
        pBadge.includes("matthew") ||
        pBadge.includes("faith") ||
        pNote.includes("scripture") ||
        pNote.includes("devotional")
      );
    }
    if (cat === "Photo Frames") {
      return pCat.includes("frame");
    }
    if (cat === "LED Frames" || cat === "LED Photo Frame") {
      return pCat.includes("led") || pSub.includes("led");
    }
    if (cat === "Regular Frames" || cat === "Regular Photo Frame") {
      return pCat.includes("regular") || pSub.includes("regular");
    }
    return p.category === cat;
  };

  const matchesColor = (p: Product, colorFamilies: string[]): boolean => {
    if (colorFamilies.length === 0) return true;
    if (!p.colors || p.colors.length === 0) return false;

    return colorFamilies.some((family) => {
      const familyDef = COLOR_FAMILIES.find((cf) => cf.name === family);
      if (!familyDef) return false;

      return p.colors.some((col) => {
        const colName = col.name.toLowerCase();
        return familyDef.matchKeywords.some((keyword) => colName.includes(keyword));
      });
    });
  };

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      // 1. Category filter
      if (!matchesCategory(p, selectedCategory)) return false;

      // 2. Department filter
      if (selectedDept !== "All") {
        if (!p.department || p.department.toLowerCase() !== selectedDept.toLowerCase()) {
          return false;
        }
      }

      // 3. Color filter
      if (!matchesColor(p, selectedColors)) return false;

      // 4. Size filter
      if (selectedSizes.length > 0) {
        if (!p.sizes || !p.sizes.some((sz) => selectedSizes.includes(sz))) {
          return false;
        }
      }

      // 5. Price filter
      const priceNum = getNumericPrice(p.price);
      const priceRangeDef = PRICE_RANGES.find((pr) => pr.id === selectedPriceRange);
      if (priceRangeDef && (priceNum < priceRangeDef.min || priceNum > priceRangeDef.max)) {
        return false;
      }

      // 6. Discount filter
      const discountDef = DISCOUNT_RANGES.find((dr) => dr.id === selectedDiscount);
      if (discountDef && discountDef.min > 0) {
        const discountPercent = calculateDiscountPercent(p.price, p.originalPrice);
        if (discountPercent < discountDef.min) return false;
      }

      // 7. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const name = (p.name || "").toLowerCase();
        const note = (p.note || "").toLowerCase();
        const desc = (p.description || "").toLowerCase();
        const cat = (p.category || "").toLowerCase();
        const badge = (p.badge || "").toLowerCase();
        if (!name.includes(q) && !note.includes(q) && !desc.includes(q) && !cat.includes(q) && !badge.includes(q)) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => getNumericPrice(a.price) - getNumericPrice(b.price));
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => getNumericPrice(b.price) - getNumericPrice(a.price));
    } else if (sortBy === "discount") {
      result = [...result].sort(
        (a, b) => calculateDiscountPercent(b.price, b.originalPrice) - calculateDiscountPercent(a.price, a.originalPrice)
      );
    } else if (sortBy === "newest") {
      result = [...result].sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    }

    return result;
  }, [
    products,
    selectedCategory,
    selectedDept,
    selectedColors,
    selectedSizes,
    selectedPriceRange,
    selectedDiscount,
    sortBy,
    searchQuery,
  ]);

  // Compute product counts for filter badges
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    STANDARD_CATEGORIES.forEach((cat) => {
      counts[cat.id] = products.filter((p) => matchesCategory(p, cat.id)).length;
    });
    return counts;
  }, [products]);

  const colorCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    COLOR_FAMILIES.forEach((fam) => {
      counts[fam.name] = products.filter((p) => matchesColor(p, [fam.name])).length;
    });
    return counts;
  }, [products]);

  const sizeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allAvailableSizes.forEach((sz) => {
      counts[sz] = products.filter((p) => (p.sizes || []).includes(sz)).length;
    });
    return counts;
  }, [products, allAvailableSizes]);

  // Clear all filters handler
  const handleClearAllFilters = () => {
    setSelectedCategory("All");
    setSelectedDept("All");
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedPriceRange("all");
    setSelectedDiscount("all");
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedDept !== "All" ||
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    selectedPriceRange !== "all" ||
    selectedDiscount !== "all" ||
    searchQuery.trim().length > 0;

  const activeFilterCount =
    (selectedCategory !== "All" ? 1 : 0) +
    (selectedDept !== "All" ? 1 : 0) +
    selectedColors.length +
    selectedSizes.length +
    (selectedPriceRange !== "all" ? 1 : 0) +
    (selectedDiscount !== "all" ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const activeCategoryTitle =
    STANDARD_CATEGORIES.find((c) => c.id === selectedCategory)?.label || selectedCategory;

  return (
    <main className="bg-[#fbf7f0] text-foreground min-h-screen pt-20 md:pt-28 pb-24">
      {/* ----------------- Top Header & Breadcrumbs (Myntra Reference) ----------------- */}
      <section className="border-b border-black/8 bg-white/70 backdrop-blur-xs py-4 px-4 sm:px-6 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-black/50 uppercase mb-2">
            <Link to="/" className="hover:text-[#47352F] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              to="/shop"
              onClick={handleClearAllFilters}
              className="hover:text-[#47352F] transition-colors"
            >
              Apparel
            </Link>
            {selectedCategory !== "All" && (
              <>
                <span>/</span>
                <span className="text-[#47352F] font-bold">{activeCategoryTitle}</span>
              </>
            )}
          </nav>

          {/* Title & Product Count */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#221B18]">
                {activeCategoryTitle}
              </h1>
              <span className="text-xs sm:text-sm font-medium text-black/50">
                - {filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"}
              </span>
            </div>

            {/* Desktop Sort Menu */}
            <div className="hidden lg:flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-black/60">
                Sort by:
              </span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="rounded-lg border border-black/15 bg-white py-1.5 pl-3 pr-8 text-xs font-semibold text-[#221B18] shadow-2xs focus:border-[#47352F] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Recommended / Featured</option>
                  <option value="discount">Better Discount</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">What's New</option>
                </select>
              </div>
            </div>
          </div>

          {/* Active Filter Chips Bar (Removable Chips & Clear All) */}
          {hasActiveFilters && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2 pt-3 border-t border-black/5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#47352F] mr-1">
                Active Filters:
              </span>

              {selectedCategory !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#47352F]/10 px-3 py-1 text-xs font-medium text-[#47352F] hover:bg-[#47352F]/20 transition"
                >
                  <span>Category: {activeCategoryTitle}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {selectedDept !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedDept("All")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#47352F]/10 px-3 py-1 text-xs font-medium text-[#47352F] hover:bg-[#47352F]/20 transition"
                >
                  <span>Gender: {selectedDept}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {selectedColors.map((colorName) => (
                <button
                  key={colorName}
                  type="button"
                  onClick={() => setSelectedColors((prev) => prev.filter((c) => c !== colorName))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-black/80 hover:bg-black/10 transition"
                >
                  <span>Color: {colorName}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}

              {selectedSizes.map((sizeName) => (
                <button
                  key={sizeName}
                  type="button"
                  onClick={() => setSelectedSizes((prev) => prev.filter((s) => s !== sizeName))}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-black/80 hover:bg-black/10 transition"
                >
                  <span>Size: {sizeName}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}

              {selectedPriceRange !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedPriceRange("all")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-black/80 hover:bg-black/10 transition"
                >
                  <span>Price: {PRICE_RANGES.find((p) => p.id === selectedPriceRange)?.label}</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {selectedDiscount !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedDiscount("all")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-black/80 hover:bg-black/10 transition"
                >
                  <span>Discount: {selectedDiscount}% & Above</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-3 py-1 text-xs font-medium text-black/80 hover:bg-black/10 transition"
                >
                  <span>Search: "{searchQuery}"</span>
                  <X className="h-3 w-3" />
                </button>
              )}

              <button
                type="button"
                onClick={handleClearAllFilters}
                className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#8A1822] hover:underline uppercase tracking-wider"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Clear All</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ----------------- Main Content Grid: Left Sidebar + Product Grid ----------------- */}
      <section className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-12 py-6 md:py-8">
        <div className="flex gap-8 items-start">
          {/* ================= DESKTOP LEFT SIDEBAR FILTERS (Myntra Work Wear Reference) ================= */}
          <aside className="hidden lg:block w-64 shrink-0 rounded-2xl border border-black/8 bg-white p-5 shadow-2xs sticky top-28 space-y-6">
            <div className="flex items-center justify-between border-b border-black/8 pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#47352F]" />
                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#221B18]">
                  Filters
                </h2>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  className="text-[11px] font-bold text-[#8A1822] hover:underline uppercase tracking-wider"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* 1. Categories / Collections Filter */}
            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#47352F]">
                Categories
              </h3>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {STANDARD_CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  const count = categoryCounts[cat.id] ?? 0;
                  return (
                    <label
                      key={cat.id}
                      className="flex items-center justify-between py-1 text-xs text-black/80 hover:text-black cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="desktop-category"
                          checked={isSelected}
                          onChange={() => setSelectedCategory(cat.id)}
                          className="h-3.5 w-3.5 accent-[#47352F] cursor-pointer"
                        />
                        <span className={isSelected ? "font-bold text-[#47352F]" : ""}>
                          {cat.label}
                        </span>
                      </div>
                      <span className="text-[11px] text-black/40 group-hover:text-black/60">
                        ({count})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 2. Department / Gender Filter */}
            <div className="border-t border-black/8 pt-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#47352F]">
                Gender / Dept
              </h3>
              <div className="space-y-1.5">
                {["All", "Men", "Women", "Kids", "Unisex"].map((dept) => {
                  const isSelected = selectedDept === dept;
                  return (
                    <label
                      key={dept}
                      className="flex items-center justify-between py-1 text-xs text-black/80 hover:text-black cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="desktop-dept"
                          checked={isSelected}
                          onChange={() => setSelectedDept(dept)}
                          className="h-3.5 w-3.5 accent-[#47352F] cursor-pointer"
                        />
                        <span className={isSelected ? "font-bold text-[#47352F]" : ""}>
                          {dept === "All" ? "All Genders" : dept}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 3. Color Filter with Color Preview Dots */}
            <div className="border-t border-black/8 pt-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#47352F]">
                Color
              </h3>
              <div className="space-y-1.5">
                {COLOR_FAMILIES.map((fam) => {
                  const isSelected = selectedColors.includes(fam.name);
                  const count = colorCounts[fam.name] ?? 0;
                  return (
                    <label
                      key={fam.name}
                      className="flex items-center justify-between py-1 text-xs text-black/80 hover:text-black cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedColors((prev) => [...prev, fam.name]);
                            } else {
                              setSelectedColors((prev) => prev.filter((c) => c !== fam.name));
                            }
                          }}
                          className="h-3.5 w-3.5 rounded-sm accent-[#47352F] cursor-pointer"
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20 shadow-2xs shrink-0"
                          style={{ backgroundColor: fam.hex }}
                        />
                        <span className={isSelected ? "font-bold text-[#47352F]" : ""}>
                          {fam.name}
                        </span>
                      </div>
                      <span className="text-[11px] text-black/40 group-hover:text-black/60">
                        ({count})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 4. Sizes Filter */}
            <div className="border-t border-black/8 pt-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#47352F]">
                Size
              </h3>
              <div className="grid grid-cols-3 gap-1.5">
                {allAvailableSizes.map((sz) => {
                  const isSelected = selectedSizes.includes(sz);
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        if (isSelected) {
                          setSelectedSizes((prev) => prev.filter((s) => s !== sz));
                        } else {
                          setSelectedSizes((prev) => [...prev, sz]);
                        }
                      }}
                      className={`rounded-lg py-1.5 text-center text-xs font-semibold transition border ${
                        isSelected
                          ? "bg-[#47352F] text-white border-[#47352F] shadow-2xs"
                          : "border-black/10 bg-black/2 text-black/70 hover:border-black/30"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Price Range Filter */}
            <div className="border-t border-black/8 pt-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#47352F]">
                Price
              </h3>
              <div className="space-y-1.5">
                {PRICE_RANGES.map((pr) => {
                  const isSelected = selectedPriceRange === pr.id;
                  return (
                    <label
                      key={pr.id}
                      className="flex items-center justify-between py-1 text-xs text-black/80 hover:text-black cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="desktop-price"
                          checked={isSelected}
                          onChange={() => setSelectedPriceRange(pr.id)}
                          className="h-3.5 w-3.5 accent-[#47352F] cursor-pointer"
                        />
                        <span className={isSelected ? "font-bold text-[#47352F]" : ""}>
                          {pr.label}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 6. Discount Filter */}
            <div className="border-t border-black/8 pt-5">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#47352F]">
                Discount Range
              </h3>
              <div className="space-y-1.5">
                {DISCOUNT_RANGES.map((dr) => {
                  const isSelected = selectedDiscount === dr.id;
                  return (
                    <label
                      key={dr.id}
                      className="flex items-center justify-between py-1 text-xs text-black/80 hover:text-black cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="desktop-discount"
                          checked={isSelected}
                          onChange={() => setSelectedDiscount(dr.id)}
                          className="h-3.5 w-3.5 accent-[#47352F] cursor-pointer"
                        />
                        <span className={isSelected ? "font-bold text-[#47352F]" : ""}>
                          {dr.label}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* ================= PRODUCT GRID (Main Area) ================= */}
          <div className="flex-1 min-w-0">
            {filteredProducts.length === 0 ? (
              /* Helpful Empty State (Myntra Reference) */
              <div className="rounded-3xl border border-black/10 bg-white p-12 text-center shadow-xs max-w-xl mx-auto my-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#47352F]/10 text-[#47352F] mb-4">
                  <Filter className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#221B18]">
                  {selectedCategory !== "All" && selectedCategory !== "Christmas Tees"
                    ? `${selectedCategory} — Coming Soon`
                    : "No matching styles found"}
                </h3>
                <p className="mt-2 text-sm text-black/60 leading-relaxed">
                  {selectedCategory !== "All" && selectedCategory !== "Christmas Tees"
                    ? "We're launching exclusively with our Christmas T-Shirt Collection first. This category is coming soon!"
                    : "We couldn't find any products matching your active filter criteria. Try clearing some filters or exploring our full catalog."}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleClearAllFilters}
                    className="rounded-full bg-[#47352F] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:bg-[#34241E] transition"
                  >
                    Clear All Filters
                  </button>
                  <Link
                    to="/shop"
                    onClick={handleClearAllFilters}
                    className="rounded-full border border-black/20 bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-black/5 transition"
                  >
                    View All Products
                  </Link>
                </div>
              </div>
            ) : (
              /* Responsive Product Cards Grid */
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 md:gap-5">
                {filteredProducts.map((product) => (
                  <ShopProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= MOBILE BOTTOM STICKY BAR (Myntra Reference) ================= */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center border-t border-black/10 bg-white/95 backdrop-blur-md shadow-2xl lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSortOpen(true)}
          className="flex-1 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-[#221B18] border-r border-black/10 flex items-center justify-center gap-2 hover:bg-black/5 active:bg-black/10 transition"
        >
          <ArrowUpDown className="h-3.5 w-3.5 text-[#47352F]" />
          <span>Sort</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileFilterOpen(true)}
          className="flex-1 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-[#221B18] flex items-center justify-center gap-2 hover:bg-black/5 active:bg-black/10 transition relative"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#47352F]" />
          <span>Filter</span>
          {activeFilterCount > 0 && (
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#8A1822] text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* ================= MOBILE SORT BOTTOM SHEET ================= */}
      <AnimatePresence>
        {mobileSortOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileSortOpen(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-3xl bg-white p-6 shadow-2xl space-y-4 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#47352F]">
                  Sort By
                </span>
                <button
                  type="button"
                  onClick={() => setMobileSortOpen(false)}
                  className="rounded-full p-1 text-black/50 hover:bg-black/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-2">
                {[
                  { id: "featured", label: "Recommended / Featured" },
                  { id: "discount", label: "Better Discount" },
                  { id: "price-asc", label: "Price: Low to High" },
                  { id: "price-desc", label: "Price: High to Low" },
                  { id: "newest", label: "What's New" },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl hover:bg-black/5 cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[#221B18]">{opt.label}</span>
                    <input
                      type="radio"
                      name="mobile-sort"
                      checked={sortBy === opt.id}
                      onChange={() => {
                        setSortBy(opt.id as any);
                        setMobileSortOpen(false);
                      }}
                      className="h-4 w-4 accent-[#47352F]"
                    />
                  </label>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MOBILE FILTER SLIDE-OVER DRAWER ================= */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileFilterOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl"
            >
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between border-b border-black/10 p-4">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-[#47352F]" />
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#221B18]">
                    Filters
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="rounded-full p-1 text-black/60 hover:bg-black/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Two-Column Body: Tabs on left, options on right */}
              <div className="flex flex-1 overflow-hidden">
                {/* Tabs */}
                <div className="w-28 border-r border-black/10 bg-[#fbf7f0] text-xs font-semibold uppercase tracking-wider text-black/70">
                  {[
                    { id: "category", label: "Category" },
                    { id: "dept", label: "Gender" },
                    { id: "color", label: "Color" },
                    { id: "size", label: "Size" },
                    { id: "price", label: "Price" },
                    { id: "discount", label: "Discount" },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMobileFilterTab(tab.id as any)}
                      className={`w-full py-3.5 px-3 text-left transition ${
                        mobileFilterTab === tab.id
                          ? "bg-white text-[#47352F] font-bold border-l-3 border-[#47352F]"
                          : "hover:bg-black/5"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content Panel */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {mobileFilterTab === "category" && (
                    <div className="space-y-2">
                      {STANDARD_CATEGORIES.map((cat) => (
                        <label key={cat.id} className="flex items-center gap-2.5 py-1 text-xs">
                          <input
                            type="radio"
                            name="mobile-cat"
                            checked={selectedCategory === cat.id}
                            onChange={() => setSelectedCategory(cat.id)}
                            className="h-4 w-4 accent-[#47352F]"
                          />
                          <span className={selectedCategory === cat.id ? "font-bold text-[#47352F]" : ""}>
                            {cat.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  {mobileFilterTab === "dept" && (
                    <div className="space-y-2">
                      {["All", "Men", "Women", "Kids", "Unisex"].map((dept) => (
                        <label key={dept} className="flex items-center gap-2.5 py-1 text-xs">
                          <input
                            type="radio"
                            name="mobile-dept"
                            checked={selectedDept === dept}
                            onChange={() => setSelectedDept(dept)}
                            className="h-4 w-4 accent-[#47352F]"
                          />
                          <span className={selectedDept === dept ? "font-bold text-[#47352F]" : ""}>
                            {dept === "All" ? "All Genders" : dept}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  {mobileFilterTab === "color" && (
                    <div className="space-y-2">
                      {COLOR_FAMILIES.map((fam) => {
                        const isSelected = selectedColors.includes(fam.name);
                        return (
                          <label key={fam.name} className="flex items-center gap-2.5 py-1 text-xs">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedColors((prev) => [...prev, fam.name]);
                                } else {
                                  setSelectedColors((prev) => prev.filter((c) => c !== fam.name));
                                }
                              }}
                              className="h-4 w-4 accent-[#47352F]"
                            />
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/20 shrink-0"
                              style={{ backgroundColor: fam.hex }}
                            />
                            <span>{fam.name}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {mobileFilterTab === "size" && (
                    <div className="grid grid-cols-2 gap-2">
                      {allAvailableSizes.map((sz) => {
                        const isSelected = selectedSizes.includes(sz);
                        return (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => {
                              if (isSelected) {
                                setSelectedSizes((prev) => prev.filter((s) => s !== sz));
                              } else {
                                setSelectedSizes((prev) => [...prev, sz]);
                              }
                            }}
                            className={`rounded-lg py-2 text-center text-xs font-semibold border ${
                              isSelected
                                ? "bg-[#47352F] text-white border-[#47352F]"
                                : "border-black/10 bg-black/2 text-black/70"
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {mobileFilterTab === "price" && (
                    <div className="space-y-2">
                      {PRICE_RANGES.map((pr) => (
                        <label key={pr.id} className="flex items-center gap-2.5 py-1 text-xs">
                          <input
                            type="radio"
                            name="mobile-price"
                            checked={selectedPriceRange === pr.id}
                            onChange={() => setSelectedPriceRange(pr.id)}
                            className="h-4 w-4 accent-[#47352F]"
                          />
                          <span>{pr.label}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {mobileFilterTab === "discount" && (
                    <div className="space-y-2">
                      {DISCOUNT_RANGES.map((dr) => (
                        <label key={dr.id} className="flex items-center gap-2.5 py-1 text-xs">
                          <input
                            type="radio"
                            name="mobile-discount"
                            checked={selectedDiscount === dr.id}
                            onChange={() => setSelectedDiscount(dr.id)}
                            className="h-4 w-4 accent-[#47352F]"
                          />
                          <span>{dr.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="border-t border-black/10 p-4 flex gap-3 bg-white">
                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  className="flex-1 rounded-full border border-black/20 py-2.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-black/5"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 rounded-full bg-[#47352F] py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:bg-[#34241E]"
                >
                  Apply ({filteredProducts.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

/* ------------------------------- Product Card Component ------------------------------- */

function ShopProductCard({ product }: { product: Product }) {
  const colors = product.colors && product.colors.length > 0 ? product.colors : [];
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const activeColor = colors[selectedColorIdx];
  const displayImg = activeColor?.img || product.img;

  const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);
  const frameLowestVariant =
    product.category.includes("Photo Frame") && product.variants?.length
      ? product.variants.reduce((lowest, variant) =>
          getNumericPrice(variant.price) < getNumericPrice(lowest.price) ? variant : lowest,
        )
      : undefined;
  const cardPrice = frameLowestVariant?.price || product.price;
  const cardOriginalPrice = frameLowestVariant?.originalPrice || product.originalPrice;
  const cardDiscountPercent = calculateDiscountPercent(cardPrice, cardOriginalPrice);

  return (
    <article className="group overflow-hidden rounded-2xl border border-black/8 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between">
      {/* Product Image Link with Evergreen Studio Spotlight */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#2d5240_0%,#173326_58%,#0c1c14_100%)] p-1 flex items-center justify-center shadow-inner">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(229,207,172,0.18),transparent_65%)]" />
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          search={{ color: activeColor?.name }}
          className="h-full w-full flex items-center justify-center overflow-hidden"
        >
          {product.video ? (
            <video
              src={product.video}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <img
              src={displayImg}
              alt={`${product.name} — ${activeColor?.name || "Model Preview"}`}
              loading="lazy"
              className="h-full w-full object-contain object-center scale-[1.08] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:scale-[1.16]"
            />
          )}
        </Link>

        {/* Product Badges */}
        <div className="absolute top-2.5 left-2.5 z-10">
          <span className="rounded-full bg-[#7A1C24] px-2.5 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-white shadow-sm">
            {product.badge || "THREADS EDITION"}
          </span>
        </div>

        {!product.category.includes("Photo Frame") && (
          <div className="absolute top-2.5 right-2.5 z-10 rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-[#47352F] shadow-2xs backdrop-blur border border-black/5">
            Model Fit
          </div>
        )}

        {/* Quick Add To Bag Bar Overlay on Hover */}
        {product.inStock ? (
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            search={{ color: activeColor?.name }}
            className="absolute inset-x-0 bottom-0 z-20 hidden md:flex items-center justify-center gap-2 bg-[#2A1E1A]/95 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white opacity-0 transition-all duration-300 group-hover:opacity-100 hover:bg-black"
          >
            SELECT SIZE +
          </Link>
        ) : (
          <div className="absolute inset-0 bg-white/75 backdrop-blur-xs flex items-center justify-center">
            <span className="rounded-full bg-black/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Card Details & Actions */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Interactive Color Variant Swatches */}
          {colors.length > 0 && (
            <div className="mb-2 flex items-center justify-between gap-1 pb-2 border-b border-black/5">
              <div className="flex items-center gap-1.5 flex-wrap">
                {colors.map((c, cIdx) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedColorIdx(cIdx);
                    }}
                    onMouseEnter={() => setSelectedColorIdx(cIdx)}
                    className={`h-4 w-4 sm:h-4.5 sm:w-4.5 rounded-full border transition-all cursor-pointer ${
                      selectedColorIdx === cIdx
                        ? "scale-115 ring-2 ring-[#47352F] ring-offset-1 border-[#47352F] shadow-2xs"
                        : "border-black/25 opacity-75 hover:opacity-100 hover:scale-110"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <span className="text-[9.5px] font-semibold text-black/50 truncate max-w-[80px]">
                {activeColor?.name}
              </span>
            </div>
          )}

          {/* Department & Subcategory / Sizes matching Image 3 */}
          <div className="flex items-center justify-between gap-1 text-[10px]">
            <span className="font-extrabold uppercase tracking-wider text-[#47352F] truncate">
              {product.department && product.subCategory
                ? `${product.department} · ${product.subCategory}`
                : product.category}
            </span>
            {product.sizes && product.sizes.length > 0 && (
              <span className="text-black/50 text-[9.5px] font-semibold uppercase tracking-wider">
                {product.sizes.join(" ")}
              </span>
            )}
          </div>

          {/* Title */}
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            search={{ color: activeColor?.name }}
          >
            <h2 className="mt-1 font-serif text-sm sm:text-base font-bold text-[#221B18] leading-snug line-clamp-1 hover:text-[#47352F] transition-colors">
              {product.name}
            </h2>
          </Link>
          <p className="mt-0.5 text-[11px] text-black/60 line-clamp-1">{product.note}</p>
        </div>

        {/* Price & Actions matching Image 3 */}
        <div className="mt-3 pt-2.5 border-t border-black/5 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-sm sm:text-base font-bold text-[#221B18]">
              {frameLowestVariant ? `Starting ${cardPrice}` : cardPrice}
            </span>
            {cardOriginalPrice && (
              <span className="text-[11px] text-black/40 line-through">
                {cardOriginalPrice}
              </span>
            )}
            {cardDiscountPercent > 0 && (
              <span className="text-[10px] font-bold text-[#2C5D2E]">
                ({cardDiscountPercent}% OFF)
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/product/$id"
              params={{ id: product.id }}
              search={{ color: activeColor?.name }}
              className="text-xs font-bold text-[#47352F] hover:underline"
            >
              Details →
            </Link>
            <Link
              to="/product/$id"
              params={{ id: product.id }}
              search={{ color: activeColor?.name }}
              className="flex h-7 w-7 md:hidden items-center justify-center rounded-full bg-[#47352F] text-white hover:bg-[#34241E] transition disabled:opacity-40 shrink-0 shadow-2xs"
              aria-label={`Select size for ${product.name}`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
