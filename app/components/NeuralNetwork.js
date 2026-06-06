"use client";

import { useEffect, useRef } from "react";

/**
 * Animated feed-forward neural network.
 * Layered nodes, faint connections, and bright "signal" pulses that travel
 * left-to-right along edges, lighting up nodes as they arrive. Reads as AI.
 *
 * Props:
 *  - layers: array of node counts per layer, e.g. [4, 6, 6, 3]
 */
export default function NeuralNetwork({ layers = [4, 6, 6, 3] }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const accent = [229, 50, 45]; // brand red
    const node = [148, 178, 222]; // soft navy-blue
    const line = [120, 150, 200];

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = []; // [layer][i] = {x,y,glow}
    let edges = []; // {a,b}
    let signals = []; // {edge, t, speed}

    function build() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const padX = width * 0.12;
      const usableW = width - padX * 2;
      nodes = [];
      for (let l = 0; l < layers.length; l++) {
        const count = layers[l];
        const x = padX + (usableW * l) / (layers.length - 1);
        const col = [];
        const padY = height * 0.12;
        const usableH = height - padY * 2;
        for (let i = 0; i < count; i++) {
          const y =
            count === 1
              ? height / 2
              : padY + (usableH * i) / (count - 1);
          col.push({ x, y, glow: 0 });
        }
        nodes.push(col);
      }

      edges = [];
      for (let l = 0; l < nodes.length - 1; l++) {
        for (let a = 0; a < nodes[l].length; a++) {
          for (let b = 0; b < nodes[l + 1].length; b++) {
            edges.push({ from: nodes[l][a], to: nodes[l + 1][b] });
          }
        }
      }
      signals = [];
    }

    function spawnSignal(i) {
      // deterministic-ish spread (no Math.random reliance for variety we use index/time)
      const edge = edges[(i * 2654435761) % edges.length];
      signals.push({ edge, t: 0, speed: 0.012 + ((i % 5) * 0.004) });
    }

    let frame = 0;
    function draw() {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // edges
      for (const e of edges) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${line[0]},${line[1]},${line[2]},0.10)`;
        ctx.lineWidth = 1;
        ctx.moveTo(e.from.x, e.from.y);
        ctx.lineTo(e.to.x, e.to.y);
        ctx.stroke();
      }

      // spawn signals periodically
      if (!reduce && frame % 6 === 0) spawnSignal(frame);

      // signals
      for (let s = signals.length - 1; s >= 0; s--) {
        const sig = signals[s];
        sig.t += sig.speed;
        if (sig.t >= 1) {
          sig.edge.to.glow = 1; // activate destination node
          signals.splice(s, 1);
          continue;
        }
        const x = sig.edge.from.x + (sig.edge.to.x - sig.edge.from.x) * sig.t;
        const y = sig.edge.from.y + (sig.edge.to.y - sig.edge.from.y) * sig.t;
        // trail
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 6);
        grad.addColorStop(0, `rgba(${accent[0]},${accent[1]},${accent[2]},0.9)`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes
      for (const col of nodes) {
        for (const n of col) {
          n.glow *= 0.94; // decay
          const pulse = reduce ? 0 : (Math.sin(frame * 0.05 + n.y) + 1) * 0.1;
          const r = 3.5 + n.glow * 4 + pulse * 2;
          const a = 0.5 + n.glow * 0.5;
          const col2 = n.glow > 0.1 ? accent : node;

          // halo
          if (n.glow > 0.05) {
            const hg = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 16);
            hg.addColorStop(
              0,
              `rgba(${accent[0]},${accent[1]},${accent[2]},${n.glow * 0.4})`
            );
            hg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.arc(n.x, n.y, 16, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.fillStyle = `rgba(${col2[0]},${col2[1]},${col2[2]},${a})`;
          ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    build();
    window.addEventListener("resize", build);
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", build);
    };
  }, [layers]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}
