"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Bot,
  Sparkles,
  Workflow,
  LineChart,
  ShieldCheck,
} from "lucide-react";
import { Reveal, StaggerGroup, fadeUp } from "./motion";
import NeuralNetwork from "./NeuralNetwork";
import TypingTerminal from "./TypingTerminal";

const capabilities = [
  {
    icon: Bot,
    title: "AI Assistants & Chatbots",
    text: "Conversational AI that automates support and engages customers 24/7.",
  },
  {
    icon: Workflow,
    title: "Intelligent Automation",
    text: "Eliminate repetitive work with smart, self-optimizing workflows.",
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    text: "Turn your data into forecasts that drive smarter business decisions.",
  },
  {
    icon: ShieldCheck,
    title: "AI-Driven Security",
    text: "Anomaly detection and fraud prevention built into your platforms.",
  },
];

export default function AISection() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(229,50,45,0.18),transparent)]" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal variants={fadeUp} as="span" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
            <Sparkles className="h-3.5 w-3.5" /> AI &amp; Innovation
          </Reveal>
          <Reveal
            variants={fadeUp}
            as="h2"
            className="mt-5 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
          >
            Powered by intelligence, built for tomorrow
          </Reveal>
          <Reveal
            variants={fadeUp}
            as="p"
            className="mt-4 text-lg leading-relaxed text-navy-200"
          >
            We embed artificial intelligence across our products and services —
            so your business doesn&apos;t just keep up, it stays ahead.
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          {/* Neural network visual */}
          <Reveal variants={fadeUp}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand/20 to-navy-400/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm">
                <div className="mb-3 flex items-center gap-2 px-2">
                  <BrainCircuit className="h-5 w-5 text-brand-300" />
                  <span className="font-heading text-sm font-semibold text-white">
                    Neural Engine
                  </span>
                  <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    live
                  </span>
                </div>
                <div className="h-[300px] w-full">
                  <NeuralNetwork layers={[4, 6, 6, 3]} />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Terminal + capabilities */}
          <div className="space-y-8">
            <Reveal variants={fadeUp}>
              <TypingTerminal />
            </Reveal>

            <StaggerGroup className="grid gap-4 sm:grid-cols-2">
              {capabilities.map((c) => (
                <Reveal key={c.title} variants={fadeUp}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-brand/40 hover:bg-white/[0.07]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/15 text-brand-300 transition-colors group-hover:bg-brand group-hover:text-white">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-base font-bold text-white">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-200">
                      {c.text}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
