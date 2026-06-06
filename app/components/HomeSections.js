"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Boxes,
  Smartphone,
  Megaphone,
  LineChart,
  Database,
  ArrowRight,
  Quote,
  Building2,
  Banknote,
  HardHat,
  Newspaper,
  UtensilsCrossed,
  ShoppingBag,
} from "lucide-react";
import {
  services,
  industries,
  process,
  testimonials,
  company,
} from "../lib/site-data";
import { Reveal, StaggerGroup, fadeUp } from "./motion";
import SectionHeading from "./SectionHeading";

const serviceIcons = {
  "customized-application": Code2,
  "erp-software-development": Boxes,
  "mobile-application": Smartphone,
  "digital-marketing": Megaphone,
  "financial-services": LineChart,
  "database-administartion": Database,
};

const industryIcons = [
  Banknote,
  Building2,
  HardHat,
  Newspaper,
  UtensilsCrossed,
  ShoppingBag,
];

export function ServicesSection() {
  return (
    <section id="services" className="relative bg-navy-50/75 py-24 backdrop-blur-[2px]">
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Do"
          title="End-to-end IT services, engineered to scale"
          subtitle="From custom applications to ERP, mobile, marketing and data — everything that builds and powers your business."
        />

        <StaggerGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = serviceIcons[s.slug] || Code2;
            return (
              <Reveal key={s.slug} variants={fadeUp}>
                <Link href={`/services/${s.slug}`}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-shadow hover:shadow-card"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                      {s.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                      {s.short}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </motion.div>
                </Link>
              </Reveal>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="relative overflow-hidden bg-white/75 py-24 backdrop-blur-[2px]">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Core Industrial Expertise"
              title="Driven to serve everything that builds and powers your business"
              subtitle="We hold profound expertise across the industries that move economies — pairing deep domain knowledge with modern engineering."
            />
            <Reveal variants={fadeUp} className="mt-8">
              <Link href="/about" className="btn-navy">
                About Kapil IT <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-2 gap-4">
            {industries.map((ind, i) => {
              const Icon = industryIcons[i % industryIcons.length];
              return (
                <Reveal key={ind} variants={fadeUp}>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="flex h-full items-center gap-3 rounded-2xl border border-navy-100 bg-navy-50/60 p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-navy shadow-soft">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-semibold text-navy-700">
                      {ind}
                    </span>
                  </motion.div>
                </Reveal>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgba(229,50,45,0.16),transparent)]" />
      <div className="container-x relative">
        <SectionHeading
          light
          eyebrow="How We Work"
          title="Collaborations made effective"
          subtitle="A proven path from understanding your business to shipping innovation that performs."
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" />
          <StaggerGroup
            className="grid gap-8 lg:grid-cols-3"
            staggerChildren={0.18}
          >
            {process.map((step, i) => (
              <Reveal key={step.title} variants={fadeUp}>
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-600 font-heading text-2xl font-bold text-white shadow-glow">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-6 font-heading text-xl font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-200">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="relative bg-navy-50/75 py-24 backdrop-blur-[2px]">
      <div className="container-x">
        <SectionHeading
          eyebrow="Client Voices"
          title="Hear from the businesses we've grown with"
          subtitle="Real outcomes from teams running their operations on our platforms."
        />

        <StaggerGroup
          className="mt-16 grid gap-6 lg:grid-cols-3"
          staggerChildren={0.14}
        >
          {testimonials.map((t, i) => (
            <Reveal key={i} variants={fadeUp}>
              <motion.figure
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-8 shadow-soft"
              >
                <Quote className="h-9 w-9 text-brand-200" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-navy-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-navy-100 pt-4">
                  <div className="font-heading text-sm font-bold text-navy">
                    {t.author}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand">
                    {t.product}
                  </div>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function CTASection() {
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
                Ready to unleash your true potential?
              </h2>
              <p className="mt-4 text-lg text-navy-200">
                We know what it takes to grow a business. Let&apos;s build your
                tomorrow, together.
              </p>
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
