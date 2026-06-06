"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import InteractiveGrid from "./InteractiveGrid";

/**
 * Animated inner-page hero banner, reused across all sub-pages.
 */
export default function PageHero({ eyebrow, title, subtitle, breadcrumb = [] }) {
  return (
    <section className="relative overflow-hidden bg-navy pt-36 pb-20 text-white sm:pt-44 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,rgba(229,50,45,0.22),transparent)]" />
      <div className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent)]">
        <InteractiveGrid gap={40} radius={170} dark />
      </div>
      <motion.div
        aria-hidden
        className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
        animate={{ y: [0, 26, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-x relative">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-1.5 text-sm text-navy-200"
        >
          <Link href="/" className="transition-colors hover:text-brand-300">
            Home
          </Link>
          {breadcrumb.map((b) => (
            <span key={b.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-navy-400" />
              {b.href ? (
                <Link
                  href={b.href}
                  className="transition-colors hover:text-brand-300"
                >
                  {b.label}
                </Link>
              ) : (
                <span className="text-white">{b.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <div className="max-w-3xl">
          {eyebrow && (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300"
            >
              {eyebrow}
            </motion.span>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
