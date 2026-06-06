"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Briefcase, ChevronDown, Check, ArrowRight } from "lucide-react";
import { careers, company } from "../lib/site-data";
import { Reveal, StaggerGroup, fadeUp } from "../components/motion";
import SectionHeading from "../components/SectionHeading";

function JobCard({ job, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <Reveal variants={fadeUp}>
      <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 p-6 text-left"
        >
          <div>
            <h3 className="font-heading text-lg font-bold text-navy">
              {job.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-navy-500">
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-brand" />
                {job.experience}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brand" />
                {job.location}
              </span>
            </div>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }}>
            <ChevronDown className="h-5 w-5 shrink-0 text-navy-400" />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid gap-8 border-t border-navy-100 p-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand">
                    Competencies
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {job.competencies.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-sm text-navy-600"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand">
                    Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {job.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 text-sm text-navy-600"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        {r}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:${company.email}?subject=Application: ${job.title}`}
                    className="btn-primary mt-6"
                  >
                    Apply Now <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export default function CareersContent() {
  return (
    <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
      <div className="container-x max-w-4xl">
        <SectionHeading
          eyebrow="Current Openings"
          title="The role for you"
          subtitle="Join a CMMI Level 3, NASSCOM-certified team building products that power entire industries."
        />
        <StaggerGroup className="mt-14 space-y-4">
          {careers.map((job, i) => (
            <JobCard key={job.title} job={job} index={i} />
          ))}
        </StaggerGroup>

        <Reveal variants={fadeUp} className="mt-12 text-center">
          <p className="text-navy-500">
            Don&apos;t see your role? We&apos;re always looking for great talent.
          </p>
          <a
            href={`mailto:${company.email}?subject=Career Enquiry`}
            className="btn-navy mt-4"
          >
            Send Us Your Resume <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
