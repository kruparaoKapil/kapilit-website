"use client";

import { Reveal, StaggerGroup, fadeUp } from "./motion";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <StaggerGroup className={`flex max-w-2xl flex-col ${alignment}`}>
      {eyebrow && (
        <Reveal variants={fadeUp} as="span" className="eyebrow">
          {eyebrow}
        </Reveal>
      )}
      <Reveal
        variants={fadeUp}
        as="h2"
        className={`mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </Reveal>
      {subtitle && (
        <Reveal
          variants={fadeUp}
          as="p"
          className={`mt-4 text-lg leading-relaxed ${
            light ? "text-navy-200" : "text-navy-500"
          }`}
        >
          {subtitle}
        </Reveal>
      )}
    </StaggerGroup>
  );
}
