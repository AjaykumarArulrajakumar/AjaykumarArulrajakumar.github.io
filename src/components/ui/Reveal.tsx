"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { SplitWords } from "@/components/motion/SplitWords";

/** Fade-and-rise entrance used across sections. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "h2" | "section";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

/** Section heading: mono index label + large heading with an italic accent. */
export function SectionHead({
  index,
  label,
  title,
  accent,
  lede,
  dark = false,
}: {
  index: string;
  label: string;
  title: string;
  accent: string;
  lede?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-8 md:mb-10">
      <Reveal>
        <p className={`eyebrow mb-5 flex items-center gap-3 ${dark ? "text-gold" : "text-teal"}`}>
          <motion.span
            aria-hidden="true"
            className={`inline-block h-px w-10 origin-left ${dark ? "bg-gold" : "bg-teal"}`}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          />
          {index} | {label}
        </p>
      </Reveal>
      <h2 className="text-[clamp(38px,4.8vw,76px)] font-bold leading-[0.98] tracking-[-0.05em]">
        <SplitWords text={title} />{" "}
        <SplitWords text={accent} delay={0.12} className={`serif-it font-normal ${dark ? "text-gold" : "text-teal"}`} />
      </h2>
      {lede && (
        <Reveal delay={0.1}>
          <p className={`mt-4 max-w-[60ch] text-[clamp(17px,1.25vw,19px)] leading-[1.65] ${dark ? "text-cream/90" : "legible font-medium text-charcoal"}`}>
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  );
}
