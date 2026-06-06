"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { company, stats } from "../lib/site-data";
import Counter from "./Counter";
import InteractiveGrid from "./InteractiveGrid";
import MagneticButton from "./MagneticButton";

const words = ["Visualize IT.", "We Deliver IT."];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-navy-50/70 pb-20 pt-32 sm:pt-40"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 bg-hero-radial" />
      {/* Mouse-reactive node grid */}
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_35%,black,transparent)]">
        <InteractiveGrid gap={36} radius={180} />
      </div>
      <motion.div
        aria-hidden
        className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-brand/20 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-navy-400/20 blur-3xl"
        animate={{ y: [0, -24, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y, opacity }} className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="eyebrow mx-auto">
            <Sparkles className="h-3.5 w-3.5" />
            {company.tagline}
          </span>

          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-6xl lg:text-7xl">
            You{" "}
            <span className="relative whitespace-nowrap">
              <span className="heading-gradient">Visualize IT</span>
            </span>
            ,
            <br />
            We{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-brand to-brand-400 bg-clip-text text-transparent">
                Deliver IT
              </span>
              <motion.svg
                viewBox="0 0 300 12"
                className="absolute -bottom-2 left-0 w-full"
                fill="none"
              >
                <motion.path
                  d="M2 9C60 3 240 3 298 9"
                  stroke="#E5322D"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
                />
              </motion.svg>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-navy-500"
          >
            We engineer your tomorrow. Regardless of the IT products or services
            you are looking for, our proven competence and uncompromising
            commitment always help us deliver the best to you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <MagneticButton href="/contact" className="btn-primary">
              Start Your Project <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#products" className="btn-ghost">
              Explore Our Products
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-navy-400"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" /> Enterprise-grade
              security
            </span>
            <span className="inline-flex items-center gap-2">
              <Zap className="h-4 w-4 text-brand" /> 38+ years of domain
              experience
            </span>
          </motion.div>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="card-glass px-4 py-6 text-center"
            >
              <div className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wide text-navy-400">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
