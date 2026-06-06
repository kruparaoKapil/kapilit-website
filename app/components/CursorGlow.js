"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Premium cursor system (desktop only):
 *  - a large soft glow aura that trails the pointer (spring lag)
 *  - a crisp dot that tracks instantly
 *  - the dot expands into a ring over links/buttons
 * Native cursor stays visible for usability. Disabled on touch + reduced-motion.
 */
export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const glowX = useSpring(x, { stiffness: 120, damping: 20, mass: 0.6 });
  const glowY = useSpring(y, { stiffness: 120, damping: 20, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 700, damping: 40 });
  const dotY = useSpring(y, { stiffness: 700, damping: 40 });

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasFinePointer || reduce) return;
    setEnabled(true);

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target;
      const interactive =
        el.closest("a, button, input, textarea, select, [data-cursor]");
      setHovering(Boolean(interactive));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* soft trailing aura */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[55] hidden h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:block"
        style={{
          x: glowX,
          y: glowY,
          background:
            "radial-gradient(circle, rgba(229,50,45,0.16) 0%, rgba(46,79,130,0.08) 40%, rgba(0,0,0,0) 70%)",
          mixBlendMode: "multiply",
        }}
      />
      {/* crisp dot / ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[58] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand lg:block"
        style={{ x: dotX, y: dotY }}
        animate={{
          width: hovering ? 46 : 12,
          height: hovering ? 46 : 12,
          backgroundColor: hovering
            ? "rgba(229,50,45,0)"
            : "rgba(229,50,45,0.9)",
          borderWidth: hovering ? 2 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      />
    </>
  );
}
