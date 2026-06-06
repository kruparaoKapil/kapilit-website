"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { products } from "../lib/site-data";
import { Reveal, StaggerGroup, fadeUp } from "./motion";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

export default function ProductShowcase() {
  return (
    <section id="products" className="relative bg-white/75 py-24 backdrop-blur-[2px]">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Solutions"
          title="Flagship products that power entire industries"
          subtitle="Purpose-built platforms refined over decades of domain experience — trusted across BFSI, chit funds and construction."
        />

        <StaggerGroup
          className="mt-16 grid gap-7 lg:grid-cols-3"
          staggerChildren={0.15}
        >
          {products.map((p) => (
            <Reveal key={p.slug} variants={fadeUp} className="h-full">
              <TiltCard className="group h-full" max={8}>
              <div
                className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white p-8 shadow-soft transition-shadow duration-300 group-hover:shadow-card"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: p.accent }}
                />
                <div
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-20"
                  style={{ backgroundColor: p.accent }}
                />

                <div className="relative" style={{ transform: "translateZ(40px)" }}>
                  <span
                    className="inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                    style={{
                      color: p.accent,
                      backgroundColor: `${p.accent}14`,
                    }}
                  >
                    {p.category}
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-navy-400">
                    {p.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-navy-500">
                    {p.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-navy-600"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: p.accent }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/products/${p.slug}`}
                  style={{ transform: "translateZ(40px)" }}
                  className="group/link relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-brand"
                >
                  Discover {p.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
              </TiltCard>
            </Reveal>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
