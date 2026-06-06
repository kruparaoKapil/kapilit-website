"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { products } from "../lib/site-data";
import { Reveal, StaggerGroup, fadeUp } from "./motion";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

export default function ProductDetail({ product }) {
  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      {/* Overview */}
      <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow={product.category}
              title={product.tagline}
              subtitle={product.description}
            />
            <Reveal variants={fadeUp} className="mt-8">
              <Link href="/contact" className="btn-primary">
                Request a Demo <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal variants={fadeUp}>
            <TiltCard className="group" max={7}>
              <div
                className="relative overflow-hidden rounded-3xl border border-navy-100 bg-navy p-10 text-white shadow-card"
                style={{ borderTop: `4px solid ${product.accent}` }}
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
                  style={{ backgroundColor: `${product.accent}55` }}
                />
                <div
                  className="relative inline-flex rounded-2xl bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "#fff" }}
                >
                  {product.name}
                </div>
                {product.image && (
                  <div className="relative mt-8 flex items-center justify-center rounded-2xl bg-white/95 p-8">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={220}
                      height={90}
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                )}
                <p className="relative mt-8 text-sm leading-relaxed text-navy-200">
                  {product.tagline}. Built and refined with deep domain
                  expertise to give your organization an unfair advantage.
                </p>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* Highlights */}
      <section className="relative bg-navy-50/75 py-24 backdrop-blur-[2px]">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why it wins"
            title={`Perfect reasons to choose ${product.name}`}
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2">
            {product.highlights.map((h) => (
              <Reveal key={h} variants={fadeUp}>
                <motion.div
                  whileHover={{ x: 6 }}
                  className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft"
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${product.accent}14`,
                      color: product.accent,
                    }}
                  >
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="font-medium text-navy-700">{h}</p>
                </motion.div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Other products */}
      <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
        <div className="container-x">
          <SectionHeading eyebrow="Explore More" title="Our other products" />
          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2">
            {others.map((p) => (
              <Reveal key={p.slug} variants={fadeUp}>
                <Link href={`/products/${p.slug}`}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-shadow hover:shadow-card"
                  >
                    <div>
                      <div
                        className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: p.accent }}
                      >
                        {p.category}
                      </div>
                      <div className="mt-1 font-heading text-xl font-bold text-navy">
                        {p.name}
                      </div>
                      <p className="mt-2 text-sm text-navy-500">{p.tagline}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-navy-400 transition-all group-hover:translate-x-1 group-hover:text-brand" />
                  </motion.div>
                </Link>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
