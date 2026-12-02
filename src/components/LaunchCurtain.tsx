import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Rocket, CheckCircle2 } from "lucide-react";
import logo from "@/assets/top right logo.png";

const LAUNCH_STORAGE_KEY = "threads_of_eden_grand_launch_v2";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  size: number;
  delay: number;
}

export function LaunchCurtain() {
  const [mounted, setMounted] = useState(false);
  const [isLaunched, setIsLaunched] = useState(true);
  const [isLaunching, setIsLaunching] = useState(false);
  const [showLiveBanner, setShowLiveBanner] = useState(false);

  const confetti = useMemo<ConfettiPiece[]>(() => {
    const palette = ["#E5CFAC", "#C9A25D", "#7A1C24", "#FFFFFF", "#2E6F4E"];
    return Array.from({ length: 54 }, (_, i) => {
      const angle = (i / 54) * Math.PI * 2 + (i % 3) * 0.2;
      const distance = 180 + (i % 7) * 65;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 60,
        rotate: (i % 2 === 0 ? 1 : -1) * (180 + i * 24),
        color: palette[i % palette.length],
        size: 6 + (i % 5) * 2.5,
        delay: (i % 6) * 0.03,
      };
    });
  }, []);

  useEffect(() => {
    setMounted(true);
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("launch") === "1") {
        localStorage.removeItem(LAUNCH_STORAGE_KEY);
        setIsLaunched(false);
        return;
      }
      const alreadyLaunched = localStorage.getItem(LAUNCH_STORAGE_KEY) === "true";
      setIsLaunched(alreadyLaunched);
    } catch {
      setIsLaunched(false);
    }
  }, []);

  // Lock body scroll while pre-launch curtain is closed
  useEffect(() => {
    if (!mounted) return;
    if (!isLaunched) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted, isLaunched]);

  const handleLaunch = () => {
    if (isLaunching) return;
    setIsLaunching(true);

    try {
      localStorage.setItem(LAUNCH_STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }

    // Open curtains after brief burst anticipation
    setTimeout(() => {
      setIsLaunched(true);
      setShowLiveBanner(true);
    }, 650);

    setTimeout(() => {
      setShowLiveBanner(false);
    }, 5000);
  };

  if (!mounted) return null;

  return (
    <>
      <AnimatePresence>
        {!isLaunched && (
          <motion.div
            key="launch-curtain-root"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.75 } }}
            className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden select-none"
          >
            {/* Left Velvet Curtain Panel */}
            <motion.div
              initial={{ x: 0 }}
              animate={isLaunching ? { x: "-100%" } : { x: 0 }}
              transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1], delay: 0.25 }}
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#0d2017] via-[#173326] to-[#1f3d2e] border-r border-[#C9A25D]/25"
            />

            {/* Right Velvet Curtain Panel */}
            <motion.div
              initial={{ x: 0 }}
              animate={isLaunching ? { x: "100%" } : { x: 0 }}
              transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1], delay: 0.25 }}
              className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#0d2017] via-[#173326] to-[#2b1014] border-l border-[#C9A25D]/25"
            />

            {/* Ambient Golden Spotlight */}
            <motion.div
              animate={
                isLaunching
                  ? { scale: 2.2, opacity: 0 }
                  : { scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }
              }
              transition={
                isLaunching
                  ? { duration: 0.8 }
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }
              className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(229,207,172,0.3)_0%,rgba(122,28,36,0.12)_50%,transparent_75%)] blur-2xl"
            />

            {/* Confetti Burst on Launch */}
            {isLaunching && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                {confetti.map((piece) => (
                  <motion.span
                    key={piece.id}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                    animate={{
                      x: piece.x,
                      y: piece.y,
                      scale: [0, 1.2, 0.9],
                      opacity: [1, 1, 0],
                      rotate: piece.rotate,
                    }}
                    transition={{
                      duration: 1.35,
                      delay: piece.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      width: piece.size,
                      height: piece.size * 0.65,
                      backgroundColor: piece.color,
                    }}
                    className="absolute rounded-xs shadow-sm"
                  />
                ))}

                {/* Expanding Golden Shockwave Ring */}
                <motion.div
                  initial={{ scale: 0.3, opacity: 0.9 }}
                  animate={{ scale: 4.5, opacity: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute h-32 w-32 rounded-full border-2 border-[#E5CFAC]"
                />
              </div>
            )}

            {/* Center Launch Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={
                isLaunching
                  ? { opacity: 0, scale: 1.08, y: -16 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mx-4 flex max-w-xl flex-col items-center rounded-3xl border border-[#E5CFAC]/25 bg-black/30 px-8 py-12 text-center backdrop-blur-xl shadow-2xl sm:px-14 sm:py-16"
            >
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mb-6 rounded-full bg-[#faf6f0] px-5 py-2.5 shadow-lg"
              >
                <img src={logo} alt="Threads of Eden" className="h-9 sm:h-11 w-auto object-contain" />
              </motion.div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7A1C24] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-white shadow-sm">
                <Sparkles className="h-3 w-3 text-[#E5CFAC]" />
                Grand Christmas Launch
              </span>

              <h1 className="mt-5 font-display text-3xl sm:text-5xl font-light tracking-tight text-white leading-[1.08]">
                Woven with Purpose.
                <br />
                <span className="italic text-[#E5CFAC]">Inspired by Grace.</span>
              </h1>

              <p className="mt-4 max-w-md text-xs sm:text-sm text-white/75 leading-relaxed">
                “For unto us a child is born, to us a son is given.” — Isaiah 9:6
              </p>

              {/* Pulsing Launch Button */}
              <div className="relative mt-9">
                <motion.span
                  animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0, 0.55] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#E5CFAC]/60"
                />
                <motion.button
                  type="button"
                  onClick={handleLaunch}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E5CFAC] via-[#f5e6cb] to-[#C9A25D] px-9 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#173326] shadow-[0_12px_36px_rgba(229,207,172,0.35)] transition cursor-pointer"
                >
                  <Rocket className="h-4 w-4" />
                  <span>{isLaunching ? "Launching..." : "Launch Website"}</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post-Launch Live Celebration Toast */}
      <AnimatePresence>
        {showLiveBanner && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[150] flex items-center gap-2.5 rounded-full border border-[#E5CFAC]/40 bg-[#173326]/95 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#E5CFAC] shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Threads of Eden Is Now Live! 🎄</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
