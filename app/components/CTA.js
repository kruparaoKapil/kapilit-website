"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { company } from "../lib/site-data";
import { Reveal, fadeUp } from "./motion";

export default function CTA({
  title = "Ready to unleash your true potential?",
  subtitle = "We know what it takes to grow a business. Let's build your tomorrow, together.",
}) {
  return (
    <section className="bg-white/60 py-24 backdrop-blur-[2px]">
      <div className="container-x">
        <Reveal variants={fadeUp}>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy px-8 py-16 text-center shadow-navy-glow sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_120%,rgba(229,50,45,0.35),transparent)]" />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-brand/20 blur-3xl"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg text-navy-200">{subtitle}</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary">
                  Talk to Our Experts <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${company.email}`}
                  className="btn inline-flex border border-white/30 text-white hover:bg-white/10"
                >
                  {company.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
