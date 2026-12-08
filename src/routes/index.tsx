import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, Tag, Gift, Copy, Check, Music2, Headphones } from "lucide-react";
import Lenis from "lenis";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { Product, getStartingVariant } from "@/lib/store";
import { subscribeNewsletterInSupabase } from "@/lib/backend";

// Asset Imports
import adBanner1 from "@/assets/ad-banner-1.jpg";
import adBanner2 from "@/assets/ad-banner-2.jpg";
import adBanner3 from "@/assets/ad-banner-3.jpg";
import christmasBundleBanner from "@/assets/christmas-bundle-banner.jpg";
import designHolyNight from "@/assets/Christmas designs/holy night.png";
import designKidsHoHo from "@/assets/Christmas designs/kids ho ho.png";
import designUnisex from "@/assets/Christmas designs/unisex.png";
import design21 from "@/assets/Christmas designs/21.png";
import design22 from "@/assets/Christmas designs/22.png";
import design23 from "@/assets/Christmas designs/23.png";
import design24 from "@/assets/Christmas designs/24.png";
import design25 from "@/assets/Christmas designs/25.png";
import heroVideo from "@/assets/hero bg vid/toe hero.mp4";
import bestSellerVideo from "@/assets/videos/best-seller.mp4";
import frameVideo1 from "@/assets/videos/frame-showcase-1.mp4";
import frameVideo2 from "@/assets/videos/frame-showcase-2.mp4";
import frameVideo3 from "@/assets/videos/frame-showcase-3.mp4";
import frameVideo4 from "@/assets/videos/frame-showcase-4.mp4";
import frameVideo5 from "@/assets/videos/frame-showcase-5.mp4";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Threads of Eden — Woven with purpose. Inspired by grace." },
      {
        name: "description",
        content:
          "Threads of Eden — Woven with Purpose. Inspired by Grace. Meaningful clothing and accessories designed for everyday life and faith.",
      },
      { property: "og:title", content: "Threads of Eden — Woven with Purpose. Inspired by Grace." },
      {
        property: "og:description",
        content:
          "More than clothing, we believe every thread can carry meaning. Wear your story. Walk in grace.",
      },
    ],
  }),
  component: HomePage,
});

/* ------------------------------- Utilities ------------------------------- */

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

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}

function useCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 220, damping: 30, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 30, mass: 0.6 });
  const [inWindow, setInWindow] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setInWindow(true);
    };
    const leave = () => setInWindow(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  return { sx, sy, inWindow };
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-20px" }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------- Page ------------------------------- */

function HomePage() {
  useLenis();
  const { sx, sy, inWindow } = useCursor();
  const [hover, setHover] = useState(false);

  return (
    <div className="relative min-h-screen bg-background text-foreground grain overflow-x-clip">
      {/* Cursor glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[100] hidden md:block -translate-x-1/2 -translate-y-1/2"
        style={{
          x: sx,
          y: sy,
          opacity: inWindow ? 1 : 0,
          width: hover ? 60 : 14,
          height: hover ? 60 : 14,
          transition:
            "width 400ms cubic-bezier(.16,1,.3,1), height 400ms cubic-bezier(.16,1,.3,1), opacity 300ms ease",
          background: "radial-gradient(circle, rgba(0,0,0,0.15), transparent 70%)",
          borderRadius: 999,
          mixBlendMode: "normal",
        }}
      />

      {/* 1. Hero (with Live Product Spotlight) */}
      <Hero onHover={setHover} />

      {/* 2. Myntra-Style Advertisement & Campaign Carousel */}
      <AdvertisementSection onHover={setHover} />

      {/* 3. Categories / Shop by Category */}
      <ShopByCategorySection onHover={setHover} />

      {/* 4. Christian Music Collection */}
      <MusicCollectionSection onHover={setHover} />

      {/* 6. Values Marquee */}
      <Marquee />

      {/* 7. About Section */}
      <HomepageAboutUs onHover={setHover} />

      {/* 8. Final Purpose Statement & CTA */}
      <CTASection onHover={setHover} />
    </div>
  );
}

/* ------------------------------- Hero ------------------------------- */

function Hero({ onHover }: { onHover: (v: boolean) => void }) {
  const { settings, products } = useStore();
  const { addToCart } = useCart();
  const hero = settings?.hero || {
    titleLine1: "Woven with",
    titleLine2: "Purpose & Grace",
    subtitle:
      "More than clothing, we believe every thread can carry meaning. Bringing together modern clothing and accessories with timeless values.",
    eyebrow: "THREADS OF EDEN",
    ctaText: "Explore The Collection",
    ctaLink: "/shop",
    imageUrl:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1800&auto=format&fit=crop&q=85",
  };
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const heroProducts = useMemo(() => {
    const heroPreferredIds = [
      "festive-quad-merry-christmas-tee",
      "holy-night-watercolor-hanger-tee",
      "joy-to-the-world-nativity-tee",
      "cozy-holiday-crew-christmas-tee",
      "jesus-reason-for-season-black-tee",
      "retro-merry-christmas-navy-tee",
      "festive-squad-merry-christmas-tee",
      "luke-2-11-savior-is-born-tee",
    ];
    return heroPreferredIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [products]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [heroPaused, setHeroPaused] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const activeProduct = heroProducts[activeIdx] || heroProducts[0];
  const productSizes =
    activeProduct?.sizes && activeProduct.sizes.length > 0
      ? activeProduct.sizes.slice(0, 5)
      : ["S", "M", "L", "XL", "XXL"];
  const productColors = activeProduct?.colors || [];
  const activeColor = productColors[selectedColorIdx] || productColors[0];
  const mainDisplayImg = activeColor?.img || activeProduct?.img;
  const cardDetailImg = activeProduct?.images?.[1] || mainDisplayImg;

  useEffect(() => {
    setSelectedColorIdx(0);
    if (activeProduct?.sizes?.length) {
      setSelectedSize(activeProduct.sizes.includes("M") ? "M" : activeProduct.sizes[0]);
    }
  }, [activeIdx, activeProduct]);

  useEffect(() => {
    if (heroPaused || heroProducts.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroProducts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroPaused, heroProducts.length]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => { });
    }
  }, []);

  const handleHeroAddToCart = () => {
    if (!activeProduct) return;
    addToCart(activeProduct, selectedSize, activeColor?.name);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      await subscribeNewsletterInSupabase(newsletterEmail);
    } catch {
      // Fallback gracefully if backend newsletter table is unavailable
    }
    setSubscribed(true);
    setNewsletterEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0f2219] pt-28 pb-12 md:pt-32 md:pb-16"
    >
      {/* Background Video + Festive Evergreen & Cranberry Gradient */}
      <motion.div className="absolute -top-12 inset-x-0 h-[115%]" style={{ y: bgY }}>
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover opacity-50"
        >
          <source src={heroVideo} type="video/mp4" />
          {hero.videoUrl && hero.videoUrl !== heroVideo && (
            <source src={hero.videoUrl} type="video/mp4" />
          )}
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d2017]/90 via-[#173326]/70 to-[#331015]/85" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN: Product Title, Newsletter Pill, Mini Switcher Pill & Tagline */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6 text-left">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#7A1C24] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white shadow-sm">
                🎄 {activeProduct?.badge || "Christmas Edition 2026"}
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct?.id || "default-title"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-medium tracking-tight text-white leading-[1.08]">
                    {activeProduct?.name || `${hero.titleLine1} ${hero.titleLine2}`}
                  </h1>
                  <p className="mt-3 text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm line-clamp-2">
                    {activeProduct?.note || activeProduct?.description || hero.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Frosted Newsletter Pill */}
              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-5 flex w-full max-w-sm items-center rounded-full border border-white/20 bg-white/12 p-1 backdrop-blur-md"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={subscribed ? "Subscribed to drops ✓" : "Subscribe to newsletter"}
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 text-xs text-white placeholder:text-white/60 focus:outline-none"
                />
                <button
                  type="submit"
                  onMouseEnter={() => onHover(true)}
                  onMouseLeave={() => onHover(false)}
                  className="shrink-0 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#1D1A18] transition hover:bg-[#E5CFAC] cursor-pointer"
                >
                  {subscribed ? "Joined ✓" : "Subscribe"}
                </button>
              </form>
            </div>

            <div className="space-y-4 pt-2">
              <p className="text-xs text-white/65 leading-relaxed max-w-xs">
                Designed for everyday life, made to reflect faith, purpose, and timeless grace.
              </p>

              {/* Frosted Thumbnail Switcher Pill + View more */}
              {heroProducts.length > 0 && (
                <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl sm:rounded-full border border-white/20 bg-white/12 p-1.5 pr-4 backdrop-blur-md max-w-full">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {heroProducts.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        title={item.name}
                        className={`h-8 w-8 overflow-hidden rounded-full border transition cursor-pointer bg-[#F5EFE6] p-0.5 shrink-0 ${activeIdx === idx
                          ? "border-white ring-2 ring-[#E5CFAC] scale-105"
                          : "border-white/30 opacity-75 hover:opacity-100"
                          }`}
                      >
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-contain rounded-full"
                        />
                      </button>
                    ))}
                  </div>
                  <a
                    href="/shop"
                    onMouseEnter={() => onHover(true)}
                    onMouseLeave={() => onHover(false)}
                    className="ml-1 text-xs font-semibold text-white hover:text-[#E5CFAC] whitespace-nowrap transition"
                  >
                    View more
                  </a>
                </div>
              )}

              <p className="font-display text-lg sm:text-xl text-white/95 leading-snug pt-1">
                He is the Reason for the Season.
                <br />
                <span className="italic text-[#E5CFAC]">“For unto us a child is born.” — Isaiah 9:6</span>
              </p>
            </div>
          </div>

          {/* CENTER COLUMN: Large Hero Product Centerpiece */}
          <div className="lg:col-span-4 flex items-center justify-center">
            {activeProduct && (
              <div className="relative flex h-[320px] sm:h-[420px] lg:h-[500px] w-full items-center justify-center">
                {/* Soft radial spotlight behind the garment */}
                <div className="absolute h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-[#E5CFAC]/15 blur-3xl pointer-events-none" />
                <AnimatePresence mode="wait">
                  <motion.a
                    key={`${activeProduct.id}-${selectedColorIdx}`}
                    href={`/product/${activeProduct.id}`}
                    initial={{ opacity: 0, scale: 0.94, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -12 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10 flex h-full w-full items-center justify-center"
                  >
                    <img
                      src={mainDisplayImg}
                      alt={activeProduct.name}
                      className="max-h-full max-w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </motion.a>
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Frosted Glass Product Card + Vertical Thumbnail Rail */}
          <div className="lg:col-span-4 flex items-center justify-center lg:justify-end gap-4">
            {activeProduct && (
              <>
                <div
                  onMouseEnter={() => setHeroPaused(true)}
                  onMouseLeave={() => setHeroPaused(false)}
                  className="w-full max-w-[340px] rounded-3xl border border-white/20 bg-white/12 p-4 sm:p-5 backdrop-blur-xl shadow-2xl"
                >
                  {/* Card Image + Vertical Size Selector */}
                  <div className="relative flex h-52 sm:h-60 items-center justify-center rounded-2xl bg-black/25 p-3 overflow-hidden">
                    <a
                      href={`/product/${activeProduct.id}`}
                      className="flex h-full w-full items-center justify-center pr-10"
                    >
                      <img
                        src={cardDetailImg}
                        alt={activeProduct.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
                      />
                    </a>

                    {/* Vertical Size Selector Pills */}
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex flex-col gap-1.5">
                      {productSizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold transition cursor-pointer ${selectedSize === sz
                            ? "bg-white text-[#1D1A18] shadow-md scale-105"
                            : "bg-white/15 text-white/75 hover:bg-white/30"
                            }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Product Name, Category & Price */}
                  <div className="mt-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <a href={`/product/${activeProduct.id}`} className="hover:underline">
                        <h3 className="truncate text-sm font-semibold text-white">
                          {activeProduct.name}
                        </h3>
                      </a>
                      <p className="truncate text-xs text-white/65">
                        {activeColor?.name ? `${activeColor.name} · ` : ""}
                        {activeProduct.category}
                      </p>
                    </div>
                    <span className="shrink-0 text-base font-bold text-white">
                      {activeProduct.price}
                    </span>
                  </div>

                  {/* Frosted Add to Cart Pill Button */}
                  <button
                    type="button"
                    onClick={handleHeroAddToCart}
                    onMouseEnter={() => onHover(true)}
                    onMouseLeave={() => onHover(false)}
                    className="mt-4 w-full rounded-full border border-white/30 bg-white/15 py-2.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#1D1A18] cursor-pointer"
                  >
                    {addedFeedback ? "Added to cart ✓" : "+ Add to cart"}
                  </button>
                </div>

                {/* Vertical Circular Color / Product Rail */}
                <div className="hidden sm:flex flex-col items-center gap-2.5">
                  {(productColors.length > 1 ? productColors : heroProducts).map((item, idx) => {
                    const isColorMode = productColors.length > 1;
                    const isActive = isColorMode ? selectedColorIdx === idx : activeIdx === idx;
                    const thumbImg = isColorMode
                      ? (item as { img?: string }).img || activeProduct.img
                      : (item as Product).img;
                    const label = item.name;

                    return (
                      <button
                        key={`${label}-${idx}`}
                        type="button"
                        title={label}
                        onClick={() =>
                          isColorMode ? setSelectedColorIdx(idx) : setActiveIdx(idx)
                        }
                        className={`h-10 w-10 overflow-hidden rounded-full border-2 transition cursor-pointer bg-[#F5EFE6] p-0.5 ${isActive
                          ? "border-white ring-2 ring-[#E5CFAC] scale-110 opacity-100"
                          : "border-white/25 opacity-55 hover:opacity-90"
                          }`}
                      >
                        <img
                          src={thumbImg}
                          alt={label}
                          className="h-full w-full object-contain rounded-full"
                        />
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function AnimatedWords({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 + delay }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </span>
  );
}

/* ------------------------ 2. Myntra-Style Advertisement Section ------------------------ */

interface AdSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  offerTag: string;
  ctaText: string;
  link: string;
  img: string;
  theme: "dark" | "light";
}

function AdvertisementSection({ onHover }: { onHover: (v: boolean) => void }) {
  const slides: AdSlide[] = [
    {
      id: "special-christmas-bundle",
      eyebrow: "🎁 SPECIAL CHRISTMAS EDITION BUNDLE · LIMITED DROP",
      headline: "THE CHRISTMAS GIFT BUNDLE",
      subheadline:
        "Includes Scented Christmas Candles, a FREE Faith T-Shirt, Ceramic Coffee Mug & Glowing LED Photo Frame.",
      offerTag: "FREE T-SHIRT INCLUDED · ₹1,999",
      ctaText: "SHOP CHRISTMAS BUNDLE",
      link: "/product/christmas-edition-bundle",
      img: christmasBundleBanner,
      theme: "light",
    },
    {
      id: "christmas-winter-edit",
      eyebrow: "🎄 CHRISTMAS COLLECTION 2026 · ISAIAH 9:6",
      headline: "THE CHRISTMAS & WINTER EDIT",
      subheadline: "Heavyweight faith-inspired tees, cozy fleece hoodies & keepsakes celebrating the birth of Christ.",
      offerTag: "UP TO 30% OFF · CHRISTMAS TEES FROM ₹499",
      ctaText: "SHOP CHRISTMAS DROP",
      link: "/shop?category=Christmas+Tees",
      img: adBanner2,
      theme: "light",
    },
    {
      id: "oversized-streetwear",
      eyebrow: "HEAVYWEIGHT WINTER DROP · 240 GSM",
      headline: "OVERSIZED STREETWEAR",
      subheadline: "Combed organic cotton with boxy drop-shoulder silhouettes built for winter layering.",
      offerTag: "CHRISTMAS TEES FROM ₹499",
      ctaText: "SHOP OVERSIZED",
      link: "/shop?category=Oversized+T-Shirts",
      img: adBanner1,
      theme: "dark",
    },
    {
      id: "end-of-season-grace",
      eyebrow: "SEASONAL STEALS · SCRIPTURE SERIES",
      headline: "WEAR YOUR STORY IN GRACE",
      subheadline: "Timeless faith-inspired tees, hoodies & frames crafted for church services, carols & gifting.",
      offerTag: "UP TO 30% OFF · SELECTED TEES",
      ctaText: "SHOP ALL DEALS",
      link: "/shop",
      img: adBanner3,
      theme: "dark",
    },
    {
      id: "led-photo-frames",
      eyebrow: "✨ ILLUMINATED KEEPSAKES · LED EDITION",
      headline: "LED PHOTO FRAMES",
      subheadline:
        "Warm ambient edge-lit crystal acrylic & wooden halo frames designed to make cherished memories and scripture glow.",
      offerTag: "CHRISTMAS OFFER · ₹900 – ₹8,500",
      ctaText: "SHOP LED FRAMES",
      link: "/shop?category=LED+Photo+Frame",
      img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1400&auto=format&fit=crop&q=85",
      theme: "dark",
    },
    {
      id: "regular-photo-frames",
      eyebrow: "🪵 HANDCRAFTED SOLID WOOD · GALLERY SERIES",
      headline: "REGULAR PHOTO FRAMES",
      subheadline:
        "Seasoned solid oak and vintage walnut gallery frames with archival mat boards and crystal-clear glass.",
      offerTag: "STARTING ₹500",
      ctaText: "SHOP REGULAR FRAMES",
      link: "/shop?category=Regular+Photo+Frame",
      img: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=1400&auto=format&fit=crop&q=85",
      theme: "light",
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[activeSlide];

  return (
    <section className="bg-[#FAF6F0] border-b border-black/5">
      {/* Myntra-style Christmas Promo / Coupon Strip */}
      <div className="bg-[#173326] text-[#E5CFAC] border-b border-[#C9A25D]/30">
        <div className="mx-auto max-w-[1600px] px-4 py-2.5 flex flex-wrap items-center justify-center gap-x-8 gap-y-1 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em]">
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-[#E5CFAC]" />
            🎄 CHRISTMAS COLLECTION · UP TO 30% OFF · OPTIONAL CODE:{" "}
            <span className="rounded bg-[#7A1C24] px-2 py-0.5 text-white">EDEN300</span>
          </span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#E5CFAC]" />
            EXPRESS DELIVERY ACROSS INDIA · CALCULATED AT CHECKOUT
          </span>
          <span className="hidden md:inline text-white/30">|</span>
          <span className="hidden md:inline">MADE TO ORDER · 7-DAY DEFECT REPLACEMENT</span>
        </div>
      </div>

      {/* Main Myntra-Style Full-Width Ad Carousel */}
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 md:px-12 pt-5 sm:pt-7 pb-4">
        <div
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E8DED2] shadow-lg bg-[#221B18]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative h-[340px] sm:h-[420px] md:h-[480px] lg:h-[520px] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={current.img}
                  alt={current.headline}
                  className="absolute inset-0 h-full w-full object-cover object-right md:object-center"
                />
                {/* Gradient scrim on the left for high-contrast ad typography */}
                <div
                  className={`absolute inset-0 ${current.theme === "dark"
                    ? "bg-gradient-to-r from-[#1A1411]/95 via-[#1A1411]/75 to-transparent sm:via-[#1A1411]/55"
                    : "bg-gradient-to-r from-[#FAF6F0]/95 via-[#FAF6F0]/80 to-transparent sm:via-[#FAF6F0]/60"
                    }`}
                />

                {/* Ad Content Overlay */}
                <div className="relative z-10 flex h-full flex-col justify-center pl-14 pr-12 sm:pl-20 sm:pr-12 md:pl-20 md:pr-16 max-w-xl md:max-w-2xl">
                  <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] mb-3 ${current.theme === "dark"
                      ? "bg-[#C39A5B] text-[#1A1411]"
                      : "bg-[#47352F] text-[#FAF6F0]"
                      }`}
                  >
                    {current.eyebrow}
                  </span>

                  <h2
                    className={`font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.02] ${current.theme === "dark" ? "text-white" : "text-[#221B18]"
                      }`}
                  >
                    {current.headline}
                  </h2>

                  <p
                    className={`mt-3 text-xs sm:text-sm md:text-base max-w-md leading-relaxed ${current.theme === "dark" ? "text-white/80" : "text-[#221B18]/80"
                      }`}
                  >
                    {current.subheadline}
                  </p>

                  <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
                    <span
                      className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-black tracking-wide ${current.theme === "dark"
                        ? "bg-white/15 text-[#E5CFAC] border border-[#E5CFAC]/30 backdrop-blur-sm"
                        : "bg-[#2C5D2E]/10 text-[#2C5D2E] border border-[#2C5D2E]/25"
                        }`}
                    >
                      {current.offerTag}
                    </span>

                    <a
                      href={current.link}
                      onMouseEnter={() => onHover(true)}
                      onMouseLeave={() => onHover(false)}
                      className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition-all shadow-md ${current.theme === "dark"
                        ? "bg-white text-[#221B18] hover:bg-[#E5CFAC]"
                        : "bg-[#47352F] text-white hover:bg-[#221B18]"
                        }`}
                    >
                      {current.ctaText}
                      <span aria-hidden>→</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              aria-label="Previous advertisement"
              onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/85 text-[#221B18] shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next advertisement"
              onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/85 text-[#221B18] shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-3.5 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-sm">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${activeSlide === idx ? "w-6 bg-[#E5CFAC]" : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChristmasGiftingSection({ onHover }: { onHover: (v: boolean) => void }) {
  const { products } = useStore();
  const bundleProduct = products.find((p) => p.id === "christmas-edition-bundle");
  const featuredTees = useMemo(() => {
    const ids = [
      "isaiah-9-6-child-is-born-tee",
      "today-in-david-savior-tee",
      "luke-2-11-savior-is-born-tee",
    ];
    return ids
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [products]);

  if (!bundleProduct && featuredTees.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FAF4EA] via-[#F7EFE1] to-[#EFE2CE] py-14 md:py-20 border-b border-[#C9A25D]/25">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7A1C24] px-3.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-white shadow-xs mb-3">
              🎄 BEST SELLERS · CHRISTMAS EDITION
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#173326] leading-[1.06]">
              Best Seller{" "}
              <span className="italic font-normal text-[#7A1C24]">T-Shirts</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-xs sm:text-sm text-[#3B2D29]/80 leading-relaxed">
              Our most-loved scripture and Christmas edition tees alongside the Special Christmas
              Edition Bundle — crafted in soft combed cotton for gifting and everyday wear.
            </p>
          </Reveal>

          <a
            href="/shop?category=Christmas+Tees"
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="inline-flex w-fit items-center gap-2.5 rounded-full bg-[#173326] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E5CFAC] shadow-md transition hover:bg-[#7A1C24] hover:text-white"
          >
            Shop Best Sellers
            <span aria-hidden>→</span>
          </a>
        </div>

        {/* Asymmetric Editorial Grid: Best Seller Video Reel + 3 Festive Tee Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <a
            href="/shop?category=Christmas+Tees"
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="group lg:col-span-5 relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#C9A25D]/40 bg-gradient-to-br from-[#173326] via-[#132B20] to-[#0D1F17] p-6 text-white shadow-xl transition-transform duration-300 hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="rounded-full bg-[#7A1C24] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  Best Seller Reel
                </span>
                <span className="text-xs font-bold text-[#E5CFAC]">
                  Christmas Collection 2026
                </span>
              </div>
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-black/30">
                <video
                  src={bestSellerVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="mt-5 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-medium text-white">
                  {bundleProduct?.name || "Christmas Best Sellers"}
                </h3>
                <p className="mt-1 text-xs text-white/75 line-clamp-2">
                  240 GSM combed cotton tees &amp; limited-edition Christmas gifting
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E5CFAC] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#173326]">
                  Shop →
                </span>
              </div>
            </div>
          </a>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featuredTees.map((p) => (
              <a
                key={p.id}
                href={`/product/${p.id}`}
                onMouseEnter={() => onHover(true)}
                onMouseLeave={() => onHover(false)}
                className="group flex flex-col justify-between rounded-3xl border border-[#C9A25D]/35 bg-white/90 p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7A1C24]/50 hover:shadow-lg"
              >
                <div>
                  <div className="aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_42%,#2d5240_0%,#173326_65%,#0c1c14_100%)] p-3 flex items-center justify-center">
                    <img
                      src={p.img}
                      alt={p.name}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3.5 px-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7A1C24]">
                      {p.badge || "Christmas Edition"}
                    </span>
                    <h3 className="mt-1 line-clamp-2 text-sm font-bold text-[#221B18] leading-snug">
                      {p.name}
                    </h3>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between px-1 pt-2 border-t border-black/5">
                  <span className="text-sm font-extrabold text-[#173326]">{p.price}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A1C24] group-hover:translate-x-0.5 transition-transform">
                    View →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 3. Special Christmas Section ------------------------ */

function ChristmasSpecialSection({ onHover }: { onHover: (v: boolean) => void }) {
  const { products } = useStore();
  const [activeDept, setActiveDept] = useState<string>("All");
  const [copied, setCopied] = useState(false);

  const christmasProducts = useMemo(() => {
    const priorityIds = [
      "christmas-edition-bundle",
      "festive-quad-merry-christmas-tee",
      "holy-night-watercolor-hanger-tee",
      "joy-to-the-world-nativity-tee",
      "cozy-holiday-crew-christmas-tee",
      "jesus-reason-for-season-black-tee",
      "retro-merry-christmas-navy-tee",
      "festive-squad-merry-christmas-tee",
      "luke-2-11-savior-is-born-tee",
    ];
    const priorityOrder = new Map(priorityIds.map((id, idx) => [id, idx]));

    return products
      .filter((p) => {
        const cat = (p.category || "").toLowerCase();
        const sub = (p.subCategory || "").toLowerCase();
        const badge = (p.badge || "").toLowerCase();
        const name = (p.name || "").toLowerCase();
        const isApparel = !cat.includes("frame");
        return (
          isApparel &&
          (sub.includes("christmas") ||
            cat.includes("christmas") ||
            badge.includes("christmas") ||
            name.includes("christmas") ||
            name.includes("nativity") ||
            name.includes("santa") ||
            name.includes("holy night") ||
            name.includes("ho ho") ||
            name.includes("joy to the world") ||
            name.includes("glory to god") ||
            name.includes("good news"))
        );
      })
      .sort((a, b) => {
        const aRank = priorityOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER;
        const bRank = priorityOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER;
        return aRank - bRank;
      });
  }, [products]);

  const filteredChristmas = useMemo(() => {
    const list = christmasProducts.filter((p) => {
      if (activeDept === "All") return true;
      if (activeDept === "Oversized") {
        return (
          (p.category || "").toLowerCase().includes("oversize") ||
          (p.category || "").toLowerCase().includes("hoodie") ||
          (p.subCategory || "").toLowerCase().includes("oversize")
        );
      }
      return p.department === activeDept;
    });
    return list.slice(0, 12);
  }, [christmasProducts, activeDept]);

  const deptTabs = [
    { id: "All", label: "All Christmas" },
    { id: "Men", label: "Men" },
    { id: "Women", label: "Women" },
    { id: "Kids", label: "Kids" },
    { id: "Oversized", label: "Oversized & Hoodie" },
  ];

  const handleCopyCode = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("EDEN300").catch(() => { });
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (christmasProducts.length === 0) return null;

  return (
    <section
      id="christmas-special"
      className="relative overflow-hidden bg-gradient-to-br from-[#0e2118] via-[#173326] to-[#2e1014] py-12 md:py-20 text-white border-b border-[#C9A25D]/25"
    >
      {/* Ambient Holiday Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#C9A25D]/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#7A1C24]/25 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-3 sm:px-6 md:px-12">
        {/* Top Editorial Banner + Coupon Card */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#7A1C24] px-3.5 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-white shadow-sm mb-3">
              <Gift className="h-3.5 w-3.5 text-[#E5CFAC]" />
              CHRISTMAS SPECIAL 2026 · ISAIAH 9:6
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.06]">
              The Christmas{" "}
              <span className="italic font-normal text-[#E5CFAC]">Special Edit</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-xs sm:text-sm text-white/75 leading-relaxed">
              Celebrate the birth of Christ with hand-illustrated Nativity art, joyful Kids&apos;
              holiday prints, and 100% combed organic cotton tees crafted for church carols,
              family gatherings, and meaningful gifting.
            </p>
          </Reveal>

          {/* Festive Offer / Coupon Pill */}
          <Reveal delay={0.08}>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E5CFAC]/25 bg-white/10 p-3.5 sm:p-4 backdrop-blur-md shadow-lg">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5CFAC]">
                  🎄 FESTIVE GIFTING OFFER
                </p>
                <p className="mt-0.5 text-sm sm:text-base font-extrabold text-white">
                  Flat ₹300 OFF Christmas Orders
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                onMouseEnter={() => onHover(true)}
                onMouseLeave={() => onHover(false)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E5CFAC] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#173326] transition hover:bg-white cursor-pointer shadow-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied EDEN300
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Code: EDEN300
                  </>
                )}
              </button>
            </div>
          </Reveal>
        </div>

        {/* Department Filter Pills */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {deptTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDept(tab.id)}
                className={`rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition cursor-pointer ${activeDept === tab.id
                  ? "bg-[#E5CFAC] text-[#173326] shadow-sm"
                  : "border border-white/20 bg-white/10 text-white/85 hover:bg-white/20"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <a
            href="/shop?category=Christmas+Tees"
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="text-xs font-bold uppercase tracking-wider text-[#E5CFAC] hover:underline"
          >
            View All Christmas ({christmasProducts.length}) →
          </a>
        </div>

        {/* Christmas Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">
          {filteredChristmas.map((p, i) => (
            <ShoppableProductCard key={p.id} product={p} index={i} onHover={onHover} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a
            href="/shop?category=Christmas+Tees"
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#7A1C24] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#96222c] shadow-md border border-[#E5CFAC]/25"
          >
            <Sparkles className="h-4 w-4 text-[#E5CFAC]" />
            Explore Full Christmas Collection
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 4.5 Christian Music Collection ------------------------ */

function MusicCollectionSection({ onHover }: { onHover: (v: boolean) => void }) {
  const collections = [
    {
      id: "sound-of-worship",
      topLabel: "Threads of Eden | Christian Music Collection",
      eyebrow: "*SOUND OF WORSHIP*",
      line1: "Faith in Every Beat.",
      line2: "Praise in Every Note.",
      cardLabel: "Christian Music",
      cardTitle: "A Collection in Grace",
      status: "Coming Soon",
      icon: "music" as const,
    },
    {
      id: "faith-unashamed",
      topLabel: "THREADS OF EDEN | SCRIPTURE-INSPIRED STREETWEAR",
      eyebrow: "*FAITH UNASHAMED*",
      line1: "Wear Your Faith.",
      line2: "Live His Truth.",
      cardLabel: "Men & Oversized Tees",
      cardTitle: "Scripture Streetwear",
      status: "Coming Soon",
      icon: "sparkles" as const,
    },
    {
      id: "jesus-above-all",
      topLabel: "THREADS OF EDEN | CHRIST-CENTRED COLLECTION",
      eyebrow: "*JESUS ABOVE ALL*",
      line1: "His Name. His Cross.",
      line2: "His Kingdom.",
      cardLabel: "Women & Everyday Tees",
      cardTitle: "Christ-Centred Collection",
      status: "Coming Soon",
      icon: "sparkles" as const,
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % collections.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [collections.length]);

  const current = collections[activeIdx];

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#10231a] py-16 text-white md:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
        <div className="absolute left-[8%] top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border border-[#E5CFAC]/30" />
        <div className="absolute left-[11%] top-1/2 h-28 w-28 -translate-y-1/2 rounded-full border border-[#E5CFAC]/40" />
        <div className="absolute right-[8%] top-1/2 h-56 w-56 -translate-y-1/2 rounded-full border border-[#E5CFAC]/20" />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-6 md:grid-cols-[1fr_0.75fr] md:px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-3 text-[#E5CFAC]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5CFAC]/40 bg-white/5">
                {current.icon === "music" ? (
                  <Music2 className="h-5 w-5" />
                ) : (
                  <Sparkles className="h-5 w-5" />
                )}
              </span>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em]">
                {current.topLabel}
              </p>
            </div>

            <p className="mt-8 font-serif text-lg italic tracking-[0.12em] text-[#E5CFAC] sm:text-xl">
              {current.eyebrow}
            </p>
            <h2 className="mt-3 max-w-3xl font-sans text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              {current.line1}
              <span className="block text-[#E5CFAC]">{current.line2}</span>
            </h2>
          </motion.div>
        </AnimatePresence>

        <div className="md:justify-self-end space-y-4">
          <div
            className="flex min-h-44 min-w-72 items-center gap-5 rounded-[2rem] border border-[#E5CFAC]/20 bg-white/[0.07] p-6 backdrop-blur-sm sm:min-w-96"
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
          >
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#7A1C24] shadow-xl">
              {current.icon === "music" ? (
                <Headphones className="h-7 w-7 text-[#E5CFAC]" />
              ) : (
                <Sparkles className="h-7 w-7 text-[#E5CFAC]" />
              )}
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E5CFAC]/75">
                {current.cardLabel}
              </p>
              <p className="mt-2 font-display text-2xl">{current.cardTitle}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/55">
                {current.status}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-end gap-2">
            {collections.map((col, idx) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition cursor-pointer ${
                  activeIdx === idx
                    ? "bg-[#E5CFAC] text-[#173326]"
                    : "border border-white/20 bg-white/5 text-white/75 hover:bg-white/15"
                }`}
              >
                {col.eyebrow.replace(/\*/g, "")}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 4. LED & Regular Frames Advertisement ------------------------ */

function FramesAdvertisementSection({ onHover }: { onHover: (v: boolean) => void }) {
  const { products } = useStore();

  const ledFrame =
    products.find((p) => p.category === "LED Photo Frame") ||
    products.find((p) => p.id === "led-acrylic-glow-frame");
  const regularFrame =
    products.find((p) => p.category === "Regular Photo Frame") ||
    products.find((p) => p.id === "classic-oak-gallery-frame");

  const ledStartPrice = (ledFrame && getStartingVariant(ledFrame)?.price) || ledFrame?.price || "₹900";
  const regStartPrice =
    (regularFrame && getStartingVariant(regularFrame)?.price) || regularFrame?.price || "₹500";

  const frameCampaigns = [
    {
      id: "led-frames-ad",
      badge: "✨ ILLUMINATED KEEPSAKES",
      title: "LED Photo Frames",
      subtitle:
        "Beautiful scripture-inspired LED frames that bring warmth and inspiration to your space.",
      offer: `Starting at ${ledStartPrice}`,
      cta: "Shop LED Frames",
      href: "/shop?category=LED+Frames",
      img:
        ledFrame?.img ||
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&auto=format&fit=crop&q=85",
      gradient: "from-[#0e2118] via-[#173326] to-[#1e4231]",
      badgeBg: "bg-[#C9A25D] text-[#173326]",
    },
    {
      id: "regular-frames-ad",
      badge: "🪵 HANDCRAFTED SOLID WOOD",
      title: "Regular Photo Frames",
      subtitle:
        "Meaningful artwork for your home, prayer space and loved ones.",
      offer: `Starting at ${regStartPrice}`,
      cta: "Shop Regular Frames",
      href: "/shop?category=Regular+Frames",
      img:
        regularFrame?.img ||
        "https://images.unsplash.com/photo-1582053433976-25c00369fc93?w=900&auto=format&fit=crop&q=85",
      gradient: "from-[#2b1014] via-[#4a1820] to-[#1d1816]",
      badgeBg: "bg-[#7A1C24] text-white",
    },
  ];

  return (
    <section className="bg-[#FAF6F0] py-10 md:py-14 border-b border-black/5">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 md:px-12">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#7A1C24]">
              🎄 CHRISTMAS GIFTING SPOTLIGHT
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#1B221E] uppercase">
              LED &amp; REGULAR PHOTO FRAMES
            </h2>
          </div>
          <a
            href="/shop?category=Photo+Frames"
            className="text-xs font-bold uppercase tracking-wider text-[#173326] hover:underline"
          >
            View All Frames →
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {frameCampaigns.map((ad, idx) => (
            <Reveal key={ad.id} delay={idx * 0.06}>
              <a
                href={ad.href}
                onMouseEnter={() => onHover(true)}
                onMouseLeave={() => onHover(false)}
                className={`group relative flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br ${ad.gradient} p-6 sm:p-8 text-white shadow-lg border border-[#E5CFAC]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                <div className="relative z-10 flex-1 text-left">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] ${ad.badgeBg}`}
                  >
                    {ad.badge}
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                    {ad.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed max-w-md">
                    {ad.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="rounded-lg border border-[#E5CFAC]/30 bg-white/10 px-3 py-1 text-xs font-bold text-[#E5CFAC]">
                      {ad.offer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#173326] transition group-hover:bg-[#E5CFAC]">
                      {ad.cta} →
                    </span>
                  </div>
                </div>

                <div className="relative z-10 h-44 w-full sm:h-48 sm:w-44 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black/25 shadow-inner">
                  {ad.id === "regular-frames-ad" ? (
                    <video
                      src={frameVideo1}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  ) : (
                    <img
                      src={ad.img}
                      alt={ad.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  )}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 3. Shop By Category ------------------------ */

interface CategoryTile {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  offer: string;
  cta: string;
  img: string;
  video?: string;
  link: string;
  gradient: string;
  badgeBg: string;
}

function ShopByCategorySection({ onHover }: { onHover: (v: boolean) => void }) {
  const { products } = useStore();
  const christmasTee = products.find((p) => p.id === "festive-quad-merry-christmas-tee") || products[0];
  const bundleItem = products.find((p) => p.id === "christmas-edition-bundle");
  const ledFrame = products.find((p) => p.category === "LED Photo Frame");
  const regularFrame = products.find((p) => p.category === "Regular Photo Frame");

  const ledStartPrice =
    (ledFrame && getStartingVariant(ledFrame)?.price) || ledFrame?.price || "₹900";
  const regStartPrice =
    (regularFrame && getStartingVariant(regularFrame)?.price) || regularFrame?.price || "₹500";

  const categoryTiles: CategoryTile[] = [
    {
      id: "cat-christmas-tees",
      badge: "🎄 LIVE CHRISTMAS DROP",
      title: "Christmas Tees",
      subtitle: "Hand-illustrated Nativity & scripture prints in 100% combed cotton.",
      offer: "Starting at ₹499",
      cta: "Shop Christmas Tees",
      img: christmasTee?.img || designHolyNight,
      link: "/shop?category=Christmas+Tees",
      gradient: "from-[#0e2118] via-[#173326] to-[#1e4231]",
      badgeBg: "bg-[#C9A25D] text-[#173326]",
    },
    {
      id: "cat-christmas-bundle",
      badge: "🎁 LIMITED EDITION BOX",
      title: "Christmas Edition Bundle",
      subtitle: "Scented candles, FREE faith tee, ceramic coffee mug & glowing LED frame.",
      offer: bundleItem?.price || "₹1,999",
      cta: "Shop Christmas Bundle",
      img: bundleItem?.img || christmasBundleBanner,
      link: "/product/christmas-edition-bundle",
      gradient: "from-[#2b1014] via-[#4a1820] to-[#1d1816]",
      badgeBg: "bg-[#7A1C24] text-white",
    },
    {
      id: "cat-led-frames",
      badge: "✨ ILLUMINATED KEEPSAKES",
      title: "LED Photo Frames",
      subtitle: "Beautiful scripture-inspired LED frames that bring warmth and inspiration to your space.",
      offer: `Starting at ${ledStartPrice}`,
      cta: "Shop LED Frames",
      img:
        ledFrame?.img ||
        "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&auto=format&fit=crop&q=85",
      link: "/shop?category=LED+Frames",
      gradient: "from-[#0e2118] via-[#173326] to-[#1e4231]",
      badgeBg: "bg-[#C9A25D] text-[#173326]",
    },
    {
      id: "cat-regular-frames",
      badge: "🪵 HANDCRAFTED SOLID WOOD",
      title: "Regular Photo Frames",
      subtitle: "Meaningful artwork for your home, prayer space and loved ones.",
      offer: `Starting at ${regStartPrice}`,
      cta: "Shop Regular Frames",
      img: "",
      video: frameVideo1,
      link: "/shop?category=Regular+Frames",
      gradient: "from-[#2b1014] via-[#4a1820] to-[#1d1816]",
      badgeBg: "bg-[#7A1C24] text-white",
    },
    {
      id: "cat-oversized",
      badge: "FAITH UNASHAMED",
      title: "Oversized T-Shirts",
      subtitle: "Wear Your Faith. Live His Truth. · Scripture-Inspired Streetwear",
      offer: "Coming Soon",
      cta: "Explore Category",
      img: designUnisex,
      link: "/shop?category=Oversized+T-Shirts",
      gradient: "from-[#0e2118] via-[#173326] to-[#1e4231]",
      badgeBg: "bg-[#C9A25D] text-[#173326]",
    },
    {
      id: "cat-men",
      badge: "SOUND OF WORSHIP",
      title: "Men T-Shirts",
      subtitle: "Faith in Every Beat. Praise in Every Note. · Christian Music Collection",
      offer: "Coming Soon",
      cta: "Explore Category",
      img: design24,
      link: "/shop?category=Men+T-Shirts",
      gradient: "from-[#2b1014] via-[#4a1820] to-[#1d1816]",
      badgeBg: "bg-[#7A1C24] text-white",
    },
    {
      id: "cat-women",
      badge: "JESUS ABOVE ALL",
      title: "Women T-Shirts",
      subtitle: "His Name. His Cross. His Kingdom. · Christ-Centred Collection",
      offer: "Coming Soon",
      cta: "Explore Category",
      img: design21,
      link: "/shop?category=Women+T-Shirts",
      gradient: "from-[#0e2118] via-[#173326] to-[#1e4231]",
      badgeBg: "bg-[#C9A25D] text-[#173326]",
    },
    {
      id: "cat-kids",
      badge: "KIDS' COLLECTION",
      title: "Kids T-Shirts",
      subtitle: "Playful festive prints and ultra-soft breathable cotton for ages 2–13Y.",
      offer: "Coming Soon",
      cta: "Explore Category",
      img: designKidsHoHo,
      link: "/shop?category=Kids+T-Shirts",
      gradient: "from-[#2b1014] via-[#4a1820] to-[#1d1816]",
      badgeBg: "bg-[#7A1C24] text-white",
    },
    {
      id: "cat-hoodies",
      badge: "WINTER LAYERS",
      title: "Unisex Hoodies",
      subtitle: "Cozy heavyweight fleece hoodies built for winter warmth and devotion.",
      offer: "Coming Soon",
      cta: "Explore Category",
      img: designUnisex,
      link: "/shop?category=Unisex+Hoodie",
      gradient: "from-[#0e2118] via-[#173326] to-[#1e4231]",
      badgeBg: "bg-[#C9A25D] text-[#173326]",
    },
  ];

  return (
    <section className="bg-[#FAF4EA] py-12 md:py-16 border-b border-[#47352F]/10">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#7A1C24]">
              🎄 CURATED DISCOVERY
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#1B221E] uppercase">
              SHOP BY CATEGORY
            </h2>
          </div>
          <a
            href="/shop"
            className="text-xs font-bold uppercase tracking-wider text-[#173326] hover:underline"
          >
            Explore All Categories →
          </a>
        </div>

        {/* 2-Column Rich Gradient Category Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {categoryTiles.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 0.04}>
              <a
                href={cat.link}
                onMouseEnter={() => onHover(true)}
                onMouseLeave={() => onHover(false)}
                className={`group relative flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br ${cat.gradient} p-6 sm:p-8 text-white shadow-lg border border-[#E5CFAC]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                <div className="relative z-10 flex-1 text-left">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] ${cat.badgeBg}`}
                  >
                    {cat.badge}
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed max-w-md">
                    {cat.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="rounded-lg border border-[#E5CFAC]/30 bg-white/10 px-3 py-1 text-xs font-bold text-[#E5CFAC]">
                      {cat.offer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#173326] transition group-hover:bg-[#E5CFAC]">
                      {cat.cta} →
                    </span>
                  </div>
                </div>

                <div className="relative z-10 h-44 w-full sm:h-48 sm:w-44 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black/25 shadow-inner flex items-center justify-center">
                  {cat.video ? (
                    <video
                      src={cat.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  ) : (
                    <img
                      src={cat.img}
                      alt={cat.title}
                      loading="lazy"
                      className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  )}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- 4. Marquee ------------------------------- */

function Marquee() {
  const { settings } = useStore();
  const items =
    settings.marqueeItems && settings.marqueeItems.length > 0
      ? settings.marqueeItems
      : [
        "100% Combed Organic Cotton",
        "7-Day Defect & Damage Replacement",
        "3 Color Variants per Design",
        "Scripture & Devotional Prints",
        "Kids sizes 2-13Y",
        "Festive Christmas Tees from ₹499",
        "Express Delivery Across India",
      ];

  return (
    <section className="border-y border-border/60 bg-[#f5efe8] py-5 overflow-hidden">
      <div className="mx-auto flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] w-max select-none">
        {[...items, ...items].map((it, i) => (
          <span
            key={i}
            className="mx-6 eyebrow flex items-center gap-6 md:mx-10 md:gap-10 text-black/80 font-semibold"
          >
            {it}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#47352F]" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- 5. Showcase (Product Cards matching Image 3) ------------------------------- */

function ShowcaseSection({ onHover }: { onHover: (v: boolean) => void }) {
  const { products } = useStore();
  const [selectedTab, setSelectedTab] = useState<string>("All");

  const tabs = [
    { id: "All", label: "All Styles" },
    { id: "Oversized", label: "🔥 Oversized Tees" },
    { id: "Christmas", label: "🎄 Christmas Edition" },
    { id: "Men T-Shirts", label: "Men's Tees" },
    { id: "Women T-Shirts", label: "Women's Tees" },
    { id: "Kids T-Shirts", label: "Kids' Tees" },
    { id: "Unisex Hoodie", label: "Hoodies" },
  ];

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const pCat = (p.category || "").toLowerCase();
      const pSub = (p.subCategory || "").toLowerCase();
      const pBadge = (p.badge || "").toLowerCase();
      const pNote = (p.note || "").toLowerCase();
      const pName = (p.name || "").toLowerCase();

      if (selectedTab === "All") return true;
      if (selectedTab === "Oversized") {
        return (
          pCat.includes("oversize") ||
          pSub.includes("oversize") ||
          pBadge.includes("oversize") ||
          pNote.includes("oversize") ||
          pName.includes("oversize")
        );
      }
      if (selectedTab === "Christmas") {
        return (
          pCat.includes("christmas") ||
          pSub.includes("christmas") ||
          pBadge.includes("christmas") ||
          pNote.includes("christmas")
        );
      }
      return p.category === selectedTab;
    });
  }, [products, selectedTab]);

  return (
    <section id="shop" className="relative py-14 md:py-24 bg-[#FAF6F0]">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 md:px-12">
        <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <Reveal>
            <p className="eyebrow mb-2 text-[#47352F] tracking-[0.25em]">
              THE DEVOTIONAL & CHRISTMAS PICKS
            </p>
            <h2 className="font-display text-2xl sm:text-3xl leading-[1.05] md:text-5xl font-bold text-[#221B18]">
              Woven with purpose.
              <br />
              <span className="italic font-normal text-[#47352F]/80">Wear your story. Walk in grace.</span>
            </h2>
          </Reveal>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${selectedTab === tab.id
                  ? "bg-[#47352F] text-white shadow-sm"
                  : "border border-black/10 bg-white text-black/75 hover:border-[#47352F]"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid: 2x2 on mobile screens (grid-cols-2), 3-4 cols on desktop */}
        {filtered.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-black/10 bg-white p-10 text-center shadow-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#173326]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#173326]">
              Coming Soon
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-[#221B18]">
              {tabs.find((t) => t.id === selectedTab)?.label || selectedTab} — Coming Soon
            </h3>
            <p className="mt-2 text-sm text-black/60 leading-relaxed">
              We&apos;re launching exclusively with our Christmas T-Shirt Collection first. More
              categories are arriving soon!
            </p>
            <button
              type="button"
              onClick={() => setSelectedTab("All")}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#47352F] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#34241E] cursor-pointer"
            >
              View Christmas Collection
              <span aria-hidden>→</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6">
            {filtered.map((p, i) => (
              <ShoppableProductCard key={p.id} product={p} index={i} onHover={onHover} />
            ))}
          </div>
        )}

        {/* Action Link to Full Shop */}
        <div className="mt-10 sm:mt-14 text-center">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 sm:gap-3 rounded-full bg-[#47352F] px-6 sm:px-8 py-3 sm:py-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#34241E] shadow-sm"
          >
            Explore Complete Apparel Catalog ({products.length})
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Shoppable Product Card (Matching Image 3) ------------------------------- */

function ShoppableProductCard({
  product,
  index,
  onHover,
}: {
  product: Product;
  index: number;
  onHover: (v: boolean) => void;
}) {
  const { addToCart } = useCart();
  const colors = product.colors && product.colors.length > 0 ? product.colors : [];
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const activeColor = colors[selectedColorIdx];
  const displayImg = activeColor?.img || product.img;
  const startingVariant = getStartingVariant(product);
  const cardPrice = startingVariant?.price || product.price;
  const cardOriginalPrice = startingVariant?.originalPrice || product.originalPrice;

  const discountPercent = calculateDiscountPercent(cardPrice, cardOriginalPrice);

  return (
    <Reveal delay={index * 0.04}>
      <article
        className="group relative flex flex-col justify-between rounded-xl sm:rounded-2xl border border-black/8 bg-white p-2.5 sm:p-3.5 shadow-2xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full"
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
      >
        {/* Card Image Container: Evergreen studio spotlight */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg sm:rounded-xl bg-[radial-gradient(circle_at_50%_42%,#2d5240_0%,#173326_58%,#0c1c14_100%)] border border-[#173326]/20 flex items-center justify-center p-1 shadow-inner">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(229,207,172,0.18),transparent_65%)]" />
          {/* Main T-Shirt Mockup Image */}
          <a
            href={`/product/${product.id}${activeColor?.name ? `?color=${encodeURIComponent(activeColor.name)}` : ""}`}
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
                alt={`${product.name} — ${activeColor?.name || "Model Cut"}`}
                loading="lazy"
                className="h-full w-full object-contain object-center scale-[1.08] drop-shadow-[0_20px_28px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:scale-[1.16]"
              />
            )}
          </a>

          {/* Badge at Top Left */}
          <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 z-10">
            <span className="rounded-full bg-[#7A1C24] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider text-white shadow-sm">
              {product.badge || "THREADS EDITION"}
            </span>
          </div>

          {/* Headless Model Framing Label */}
          <div className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 z-10 rounded-full bg-white/90 px-1.5 sm:px-2 py-0.5 text-[7.5px] sm:text-[8.5px] font-bold uppercase tracking-wider text-[#173326] shadow-2xs backdrop-blur border border-black/5">
            Model Fit
          </div>

          {/* Quick Add To Bag Bar Overlay */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product, undefined, activeColor?.name);
            }}
            className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-1.5 bg-[#0e2118]/95 py-2 sm:py-3 text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#E5CFAC] opacity-0 transition-all duration-300 group-hover:opacity-100 hover:bg-[#7A1C24] hover:text-white cursor-pointer"
          >
            QUICK ADD TO BAG +
          </button>
        </div>

        {/* Interactive Color Variant Swatches below image */}
        {colors.length > 0 && (
          <div className="mt-2 flex items-center justify-between gap-1 px-0.5">
            <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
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
                  className={`h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 rounded-full border transition-all cursor-pointer ${selectedColorIdx === cIdx
                    ? "scale-115 ring-2 ring-[#47352F] ring-offset-1 border-[#47352F] shadow-2xs"
                    : "border-black/25 opacity-75 hover:opacity-100 hover:scale-110"
                    }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
            <span className="text-[9px] sm:text-[10px] font-semibold text-black/60 truncate max-w-[80px] sm:max-w-[100px]">
              {activeColor?.name}
            </span>
          </div>
        )}

        {/* Product Details Section matching Image 3 */}
        <div className="mt-2 px-0.5 flex flex-col flex-1 justify-between">
          <div>
            {/* Row 1: Department · Category on left, Sizes on right matching Image 3 */}
            <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[10.5px]">
              <span className="font-extrabold uppercase tracking-wider text-[#47352F] truncate">
                {product.department && product.subCategory
                  ? `${product.department} · ${product.subCategory}`
                  : product.category}
              </span>
              {product.sizes && product.sizes.length > 0 && (
                <span className="text-[8.5px] sm:text-[10px] font-semibold text-black/50 tracking-wider uppercase">
                  {product.sizes.slice(0, 4).join(" ")}
                </span>
              )}
            </div>

            {/* Row 2: Product Title */}
            <a
              href={`/product/${product.id}${activeColor?.name ? `?color=${encodeURIComponent(activeColor.name)}` : ""}`}
              className="mt-1 block hover:text-[#47352F] transition-colors"
            >
              <h3 className="font-serif text-xs sm:text-base font-bold text-[#221B18] leading-snug line-clamp-1">
                {product.name}
              </h3>
            </a>

            {/* Row 3: Product Note / Fabric Description matching Image 3 */}
            <p className="mt-0.5 text-[10px] sm:text-xs text-black/60 line-clamp-1">
              {product.note || product.description?.slice(0, 50)}
            </p>
          </div>

          {/* Row 4: Price & Crossed-Out Original Price on left, Details → on right matching Image 3 */}
          <div className="mt-2.5 pt-2 border-t border-black/5 flex items-baseline justify-between">
            <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
              <span className="text-xs sm:text-base font-extrabold text-[#221B18]">
                {startingVariant ? `Starting ${cardPrice}` : cardPrice}
              </span>
              {cardOriginalPrice && (
                <span className="text-[10px] sm:text-xs text-black/45 line-through font-normal">
                  {cardOriginalPrice}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="text-[9px] sm:text-[10.5px] font-bold text-[#2C5D2E]">
                  ({discountPercent}% OFF)
                </span>
              )}
            </div>

            <a
              href={`/product/${product.id}${activeColor?.name ? `?color=${encodeURIComponent(activeColor.name)}` : ""}`}
              className="text-[10.5px] sm:text-xs font-bold text-[#47352F] hover:underline whitespace-nowrap ml-1"
            >
              Details →
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/* ------------------------ 6. Homepage Short About Us ------------------------ */

function HomepageAboutUs({ onHover }: { onHover: (v: boolean) => void }) {
  return (
    <section className="bg-[#fbf7f0] py-20 md:py-28 border-b border-black/5 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
          {/* Left Column: Brand Statement */}
          <div className="md:col-span-5 text-center md:text-left">
            <Reveal>
              <p className="eyebrow mb-3 text-[#47352F] tracking-[0.3em]">
                HOMEPAGE — OUR PURPOSE
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#221b18] leading-[1.05]">
                THREADS OF EDEN
              </h2>
              <p className="mt-3 text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-[#47352F]">
                Woven with Purpose. Inspired by Grace.
              </p>

              <div className="mt-8 pt-8 border-t border-[#47352F]/15 flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#47352F] border border-[#47352F]/15 shadow-2xs">
                  Genesis 1:27
                </span>
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#47352F] border border-[#47352F]/15 shadow-2xs">
                  Ephesians 2:10
                </span>
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#47352F] border border-[#47352F]/15 shadow-2xs">
                  Colossians 3:23
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Narrative Copy */}
          <div className="md:col-span-7">
            <Reveal delay={0.15}>
              <div className="space-y-5 text-base sm:text-lg leading-[1.8] text-black/85 font-light">
                <p>
                  More than clothing, we believe every thread can carry meaning. At Threads of Eden,
                  we bring together modern clothing and accessories with timeless values, creating
                  pieces inspired by faith, purpose, and the beauty of God’s creation.
                </p>
                <p className="text-[#221b18] font-medium">
                  Designed for everyday life, made to reflect what matters most.
                </p>
                <div className="pt-2">
                  <p className="font-display text-2xl text-[#47352F] font-semibold italic">
                    Wear your story. Walk in grace.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/about"
                  onMouseEnter={() => onHover(true)}
                  onMouseLeave={() => onHover(false)}
                  className="rounded-full bg-[#47352F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all hover:bg-[#34241e] shadow-sm"
                >
                  Read Our Story →
                </a>
                <a
                  href="/shop"
                  onMouseEnter={() => onHover(true)}
                  onMouseLeave={() => onHover(false)}
                  className="rounded-full border border-[#47352F] bg-transparent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#47352F] transition-all hover:bg-[#47352F]/10"
                >
                  Explore Collection
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 7. Editorial Collections ------------------------ */

function Collections({ onHover }: { onHover: (v: boolean) => void }) {
  const items = [
    {
      img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&auto=format&fit=crop&q=85",
      title: "Oversized Streetwear",
      tag: "Drop-shoulder boxy comfort · 240 GSM",
      href: "/shop?category=Oversized+T-Shirts",
    },
    {
      img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&auto=format&fit=crop&q=85",
      title: "Christmas Collection",
      tag: "Nativity silhouettes & joyous tidings",
      href: "/shop?category=Christmas+Tees",
    },
    {
      img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=1200&auto=format&fit=crop&q=85",
      title: "Kids' Collection",
      tag: "Playful designs made with purpose",
      href: "/shop?category=Kids+T-Shirts",
    },
    {
      img: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1200&auto=format&fit=crop&q=85",
      title: "Devotional Keepsakes",
      tag: "Illuminated LED & solid wood frames",
      href: "/shop?category=Photo+Frames",
    },
  ];

  return (
    <section className="bg-[#221b18] py-28 text-white md:py-44">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-16 flex items-end justify-between">
          <Reveal>
            <p className="eyebrow" style={{ color: "#E5CFAC" }}>
              Silhouettes
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1] md:text-7xl">
              Editorial
              <br />
              <span className="italic text-[#E5CFAC]">wardrobe.</span>
            </h2>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
          {items.map((item) => (
            <EditorialCard
              key={item.title}
              item={item}
              className="md:col-span-6 md:aspect-[4/5]"
              onHover={onHover}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function EditorialCard({
  item,
  className = "",
  onHover,
}: {
  item: { img: string; title: string; tag: string; href: string };
  className?: string;
  onHover: (v: boolean) => void;
}) {
  return (
    <Reveal className={className}>
      <a
        href={item.href}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        className="group relative block h-full w-full overflow-hidden rounded-2xl"
      >
        <img
          src={item.img}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#221b18]/80 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
          <p className="eyebrow mb-3 text-[#E5CFAC]">{item.tag}</p>
          <h3 className="font-display text-3xl md:text-5xl">{item.title}</h3>
          <div className="mt-6 flex translate-y-4 items-center gap-3 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="eyebrow text-white">Explore range</span>
            <span aria-hidden>→</span>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

/* ------------------------ 8. Featured Product ------------------------ */

function FeaturedProduct({ onHover }: { onHover: (v: boolean) => void }) {
  const { products } = useStore();
  const signaturePieces = useMemo(() => {
    const ids = ["today-in-david-savior-tee", "isaiah-9-6-child-is-born-tee"];
    const picked = ids
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    if (picked.length > 0) return picked;
    const fallback =
      products.find((p) => p.isFeatured && p.id !== "christmas-edition-bundle") || products[0];
    return fallback ? [fallback] : [];
  }, [products]);

  const [activeIdx, setActiveIdx] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    if (signaturePieces.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % signaturePieces.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [signaturePieces.length]);

  const featured = signaturePieces[activeIdx] || signaturePieces[0];
  if (!featured) return null;

  return (
    <section className="relative overflow-hidden bg-[#fbf7f0] py-20 md:py-36">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 px-4 md:grid-cols-2 md:gap-16 md:px-12">
        <div className="relative order-2 md:order-1">
          <Reveal>
            <p className="eyebrow mb-6 text-[#47352F]">Iconic Signature Piece</p>
            <h2 className="font-display text-3xl leading-[1.05] md:text-6xl">{featured.name}</h2>
          </Reveal>

          <Reveal delay={0.15} className="mt-6 max-w-md">
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              {featured.description}
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-10">
            <div className="flex flex-wrap items-center gap-6">
              <p className="font-display text-3xl font-light">{featured.price}</p>
              <button
                type="button"
                onClick={() => addToCart(featured)}
                onMouseEnter={() => onHover(true)}
                onMouseLeave={() => onHover(false)}
                className="btn-luxe cursor-pointer"
              >
                Add to Bag
              </button>
              <a
                href={`/product/${featured.id}`}
                className="text-xs font-semibold uppercase tracking-wider text-[#47352F] hover:underline"
              >
                Full Details →
              </a>
            </div>
          </Reveal>

          {signaturePieces.length > 1 && (
            <div className="mt-6 flex items-center gap-3">
              {signaturePieces.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    activeIdx === idx
                      ? "border-[#173326] bg-[#173326] text-white"
                      : "border-black/15 bg-white text-[#47352F] hover:border-[#173326]"
                  }`}
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-5 w-5 rounded-full object-contain bg-[#F5EFE6]"
                  />
                  <span className="max-w-[160px] truncate">{item.name}</span>
                </button>
              ))}
            </div>
          )}

          <Reveal
            delay={0.45}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8 md:mt-14 md:gap-8 md:pt-10"
          >
            {[
              ["240 GSM", "Heavy Combed Cotton"],
              ["3 Variants", "Per Scripture Artwork"],
              ["Faith-Rooted", "Inspired by Grace"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="font-display text-2xl font-light">{v}</p>
                <p className="eyebrow mt-1 text-muted-foreground">{l}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="relative order-1 md:order-2">
          <a
            href={`/product/${featured.id}`}
            className="block relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-2xl shadow-2xl border border-black/5 bg-[radial-gradient(circle_at_50%_42%,#2d5240_0%,#173326_65%,#0c1c14_100%)] p-6 group"
          >
            <img
              src={featured.img}
              alt={featured.name}
              className="h-full w-full object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)] transition-transform duration-700 group-hover:scale-105"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 8. Final CTA Section ------------------------ */

function CTASection({ onHover }: { onHover: (v: boolean) => void }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#173326] via-[#12291e] to-[#3a1217] text-white py-24 md:py-36">
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 text-center">
        <Reveal>
          <p className="eyebrow mb-4 text-[#E5CFAC] tracking-[0.3em]">
            🎄 WEAR YOUR STORY · CELEBRATE HIS GRACE
          </p>
          <h2 className="font-display text-3xl sm:text-5xl md:text-7xl leading-tight">
            He is the reason for the season.
            <br />
            <span className="italic text-[#E5CFAC]">Every thread carries His light.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm md:text-base text-white/85 leading-relaxed font-light">
            From cozy Christmas church services and carol nights to thoughtful gifts for loved ones,
            our faith-inspired apparel is crafted to remind you that you are deeply loved and made with purpose.
          </p>
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-[#E5CFAC]/90">
            “For unto us a child is born, to us a son is given.” — Isaiah 9:6
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/shop?category=Christmas+Tees"
              onMouseEnter={() => onHover(true)}
              onMouseLeave={() => onHover(false)}
              className="rounded-full bg-[#7A1C24] px-8 py-3.5 text-center text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg transition hover:bg-[#93222b]"
            >
              Shop Christmas Collection →
            </a>
            <a
              href="/about"
              onMouseEnter={() => onHover(true)}
              onMouseLeave={() => onHover(false)}
              className="rounded-full border border-white/60 bg-transparent px-8 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-white hover:text-[#173326]"
            >
              Our Story & Inspiration
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
