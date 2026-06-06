"use client";

import { useEffect, useRef } from "react";

/**
 * Mouse-reactive node grid drawn on canvas.
 * Nodes near the cursor light up (brand red), scale, drift toward the pointer,
 * and connect with lines — an "IT constellation" effect.
 *
 * Props:
 *  - gap: spacing between nodes (px)
 *  - radius: cursor influence radius (px)
 *  - className
 *  - dark: render light-on-dark (for navy sections)
 */
export default function InteractiveGrid({
  gap = 38,
  radius = 170,
  className = "",
  dark = false,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];

    // Pointer in canvas space. Start off-screen.
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const base = dark ? [148, 178, 222] : [46, 79, 130]; // navy-ish dots
    const accent = [229, 50, 45]; // brand red

    function build() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * gap;
          const y = r * gap;
          nodes.push({
            ox: x,
            oy: y,
            x,
            y,
            // gentle ambient phase for idle shimmer
            phase: (c + r) * 0.6,
          });
        }
      }
    }

    let t = 0;
    function draw() {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      // ease pointer toward target for smooth trailing
      pointer.x += (pointer.tx - pointer.x) * 0.18;
      pointer.y += (pointer.ty - pointer.y) * 0.18;

      const lit = [];

      for (const n of nodes) {
        const dx = pointer.x - n.ox;
        const dy = pointer.y - n.oy;
        const dist = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - dist / radius); // 0..1

        // pull nodes slightly toward the cursor
        const pull = influence * 14;
        const ang = Math.atan2(dy, dx);
        const targetX = n.ox + Math.cos(ang) * pull;
        const targetY = n.oy + Math.sin(ang) * pull;
        n.x += (targetX - n.x) * 0.12;
        n.y += (targetY - n.y) * 0.12;

        // ambient twinkle
        const twinkle = reduce ? 0 : (Math.sin(t * 1.6 + n.phase) + 1) * 0.06;
        const size = 1 + influence * 3 + twinkle * 2;
        const alpha = 0.18 + influence * 0.8 + twinkle;

        const col = influence > 0.05 ? accent : base;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${Math.min(
          alpha,
          1
        )})`;
        ctx.arc(n.x, n.y, size, 0, Math.PI * 2);
        ctx.fill();

        if (influence > 0.15) lit.push({ n, influence });
      }

      // connect lit nodes near the cursor
      for (let i = 0; i < lit.length; i++) {
        for (let j = i + 1; j < lit.length; j++) {
          const a = lit[i].n;
          const b = lit[j].n;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < gap * 1.8) {
            const strength =
              Math.min(lit[i].influence, lit[j].influence) *
              (1 - d / (gap * 1.8));
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${
              strength * 0.6
            })`;
            ctx.lineWidth = strength * 1.4;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // glow ring around cursor
      if (pointer.tx > -9000) {
        const g = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius
        );
        g.addColorStop(0, `rgba(${accent[0]},${accent[1]},${accent[2]},0.10)`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(
          pointer.x - radius,
          pointer.y - radius,
          radius * 2,
          radius * 2
        );
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
    }
    function onLeave() {
      pointer.tx = -9999;
      pointer.ty = -9999;
    }

    build();
    // listen on window so the grid reacts even when content sits on top of it
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseout", onLeave);
    window.addEventListener("resize", build);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("resize", build);
    };
  }, [gap, radius, dark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
