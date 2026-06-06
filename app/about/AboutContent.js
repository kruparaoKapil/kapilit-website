"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Award,
  ShieldCheck,
  Heart,
  Scale,
  Users,
  HandHeart,
} from "lucide-react";
import {
  about,
  certifications,
  stats,
  values,
  industries,
} from "../lib/site-data";
import { Reveal, StaggerGroup, fadeUp } from "../components/motion";
import SectionHeading from "../components/SectionHeading";
import Counter from "../components/Counter";

const valueIcons = [Award, ShieldCheck, Scale, Users, HandHeart];

export default function AboutContent() {
  return (
    <>
      {/* Intro + certifications */}
      <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="We Commit, You Grow"
              subtitle={about.intro}
            />
            <Reveal variants={fadeUp} as="p" className="mt-5 text-navy-500">
              {about.group}
            </Reveal>
            <Reveal variants={fadeUp} as="p" className="mt-4 text-navy-500">
              {about.commitment}
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-2 gap-4">
            {certifications.map((c) => (
              <Reveal key={c} variants={fadeUp}>
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-navy-100 bg-navy-50/60 p-6 text-center">
                  <ShieldCheck className="h-8 w-8 text-brand" />
                  <span className="mt-3 font-heading text-sm font-bold text-navy">
                    {c}
                  </span>
                </div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="relative bg-navy-50/75 py-24 backdrop-blur-[2px]">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, label: "Mission", text: about.mission },
            { icon: Eye, label: "Vision", text: about.vision },
          ].map(({ icon: Icon, label, text }) => (
            <Reveal key={label} variants={fadeUp}>
              <motion.div
                whileHover={{ y: -6 }}
                className="relative h-full overflow-hidden rounded-3xl border border-navy-100 bg-white p-9 shadow-soft"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
                  {label}
                </h3>
                <p className="mt-3 leading-relaxed text-navy-500">{text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="relative bg-navy py-20 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(229,50,45,0.16),transparent)]" />
        <div className="container-x relative">
          <StaggerGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s) => (
              <Reveal key={s.label} variants={fadeUp} className="text-center">
                <div className="font-heading text-4xl font-extrabold text-white sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wide text-navy-200">
                  {s.label}
                </div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Values */}
      <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles that guide everything we do"
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <Reveal key={v.title} variants={fadeUp}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="group h-full rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-shadow hover:shadow-card"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500">
                      {v.text}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Clientele */}
      <section className="relative bg-navy-50/75 py-24 backdrop-blur-[2px]">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Clientele"
            title="A large clientele and highly diversified portfolios"
            subtitle="In every sector where we operate, our name has become synonymous with creating and rendering products and services of great value."
          />
          <StaggerGroup className="mt-12 flex flex-wrap justify-center gap-3">
            {industries.map((ind) => (
              <Reveal key={ind} variants={fadeUp}>
                <span className="inline-flex rounded-full border border-navy-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-700">
                  {ind}
                </span>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
