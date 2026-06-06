"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ArrowRight,
  Code2,
  Boxes,
  Smartphone,
  Megaphone,
  LineChart,
  Database,
} from "lucide-react";
import { services } from "../lib/site-data";
import { Reveal, StaggerGroup, fadeUp } from "./motion";
import SectionHeading from "./SectionHeading";

const icons = {
  "customized-application": Code2,
  "erp-software-development": Boxes,
  "mobile-application": Smartphone,
  "digital-marketing": Megaphone,
  "financial-services": LineChart,
  "database-administartion": Database,
};

export default function ServiceDetail({ service }) {
  const Icon = icons[service.slug] || Code2;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Overview */}
      <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Service"
              title={service.short}
              subtitle={service.description}
            />
            <Reveal variants={fadeUp} className="mt-8">
              <Link href="/contact" className="btn-primary">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <Reveal variants={fadeUp}>
            <div className="relative overflow-hidden rounded-3xl border border-navy-100 bg-gradient-to-br from-navy to-navy-700 p-10 text-white shadow-card">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-brand/30 blur-3xl" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                <Icon className="h-8 w-8 text-brand-300" />
              </div>
              <h3 className="relative mt-6 font-heading text-2xl font-bold">
                {service.name}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-navy-200">
                Delivered by experts with deep domain knowledge and an
                uncompromising commitment to quality.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="relative bg-navy-50/75 py-24 backdrop-blur-[2px]">
        <div className="container-x">
          <SectionHeading
            eyebrow="What's included"
            title={`The features of our ${service.name}`}
          />
          <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f) => (
              <Reveal key={f} variants={fadeUp}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="group flex h-full items-center gap-3 rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Check className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-navy-700">{f}</span>
                </motion.div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Other services */}
      <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
        <div className="container-x">
          <SectionHeading eyebrow="Explore More" title="Our other services" />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => {
              const OtherIcon = icons[s.slug] || Code2;
              return (
                <Reveal key={s.slug} variants={fadeUp}>
                  <Link href={`/services/${s.slug}`}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      className="group h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-shadow hover:shadow-card"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand">
                        <OtherIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-heading text-base font-bold text-navy">
                        {s.name}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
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
    </>
  );
}
