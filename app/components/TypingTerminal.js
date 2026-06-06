"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const lines = [
  { t: "$ kapil-ai init --project enterprise", c: "text-brand-300" },
  { t: "→ Analyzing business requirements…", c: "text-navy-200" },
  { t: "✓ Intelligent automation enabled", c: "text-emerald-300" },
  { t: "✓ Predictive analytics model trained", c: "text-emerald-300" },
  { t: "✓ Smart workflows deployed", c: "text-emerald-300" },
  { t: "→ AI assistant ready. We Commit, You Grow.", c: "text-white" },
];

export default function TypingTerminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [done, setDone] = useState([]);
  const [current, setCurrent] = useState("");
  const [li, setLi] = useState(0);

  useEffect(() => {
    if (!inView || li >= lines.length) return;
    const full = lines[li].t;
    let ci = 0;
    const interval = setInterval(() => {
      ci++;
      setCurrent(full.slice(0, ci));
      if (ci >= full.length) {
        clearInterval(interval);
        setTimeout(() => {
          setDone((d) => [...d, lines[li]]);
          setCurrent("");
          setLi((n) => n + 1);
        }, 350);
      }
    }, 28);
    return () => clearInterval(interval);
  }, [inView, li]);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#050d1c] shadow-2xl"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        <span className="ml-3 font-mono text-xs text-navy-300">
          kapil-ai — zsh
        </span>
      </div>
      <div className="min-h-[210px] space-y-2 p-5 font-mono text-[13px] leading-relaxed">
        {done.map((l, i) => (
          <div key={i} className={l.c}>
            {l.t}
          </div>
        ))}
        {li < lines.length && (
          <div className={lines[li]?.c}>
            {current}
            <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-brand align-middle" />
          </div>
        )}
      </div>
    </div>
  );
}
