"use client";

import { Reveal, StaggerGroup, fadeUp } from "./motion";

export default function LegalSection({ sections }) {
  return (
    <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
      <div className="container-x max-w-3xl">
        <StaggerGroup className="space-y-10">
          {sections.map((s) => (
            <Reveal key={s.heading} variants={fadeUp}>
              <h2 className="font-heading text-xl font-bold text-navy">
                {s.heading}
              </h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-navy-500">
                  {p}
                </p>
              ))}
            </Reveal>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
