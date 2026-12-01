import { useMemo } from "react";

/**
 * Lightweight, pointer-events-none CSS snowfall overlay for the Christmas theme.
 */
export function SnowfallOverlay() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.3 + (i % 5) * 3) % 100}%`,
        size: 3 + (i % 4) * 1.5,
        duration: `${10 + (i % 6) * 2.5}s`,
        delay: `${-(i * 1.3) % 10}s`,
        opacity: 0.22 + (i % 4) * 0.1,
      })),
    [],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
    >
      {flakes.map((f) => (
        <span
          key={f.id}
          className="christmas-snowflake"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        />
      ))}
    </div>
  );
}
