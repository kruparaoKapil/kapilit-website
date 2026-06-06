"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * Fixed, full-viewport ambient background that parallaxes as the user scrolls.
 * Sits behind all content (-z-10). Page sections use slightly translucent
 * backgrounds so these aurora blobs subtly drift through while scrolling.
 */
export default function ScrollBackground() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 60, damping: 24 });

  const y1 = useTransform(p, [0, 1], ["-8%", "30%"]);
  const y2 = useTransform(p, [0, 1], ["10%", "-25%"]);
  const y3 = useTransform(p, [0, 1], ["0%", "40%"]);
  const rot = useTransform(p, [0, 1], [0, 60]);
  const hue = useTransform(p, [0, 0.5, 1], [0, 18, 0]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white">
      {/* faint dot grid baseline */}
      <div className="absolute inset-0 bg-grid-navy [background-size:40px_40px] opacity-[0.35]" />

      <motion.div
        style={{ y: y1, rotate: rot }}
        className="absolute -left-32 top-[6%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(229,50,45,0.16),transparent_60%)] blur-2xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute -right-40 top-[38%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(46,79,130,0.18),transparent_60%)] blur-2xl"
      />
      <motion.div
        style={{ y: y3, rotate: hue }}
        className="absolute left-[20%] top-[72%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(11,31,58,0.12),transparent_60%)] blur-2xl"
      />
    </div>
  );
}
