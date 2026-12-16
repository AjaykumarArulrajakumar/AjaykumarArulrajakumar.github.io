"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Heading text that rises word by word out of a mask when it scrolls into view. */
export function SplitWords({
  text,
  className,
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            whileInView={{ y: "0%", rotate: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function Word({ w, p, a, b }: { w: string; p: MotionValue<number>; a: number; b: number }) {
  const o = useTransform(p, [a, b], [0.28, 1]);
  return (
    <motion.span style={{ opacity: o }} className="inline">
      {w}{" "}
    </motion.span>
  );
}

/** Paragraph whose words light up in reading order as it scrolls through the view. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.35"] });
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} w={w} p={scrollYProgress} a={i / words.length} b={Math.min(1, (i + 3) / words.length)} />
        ))}
      </span>
    </p>
  );
}

/** Endless keyword band that drifts sideways and speeds with scroll direction. */
export function Marquee({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const reduce = useReducedMotion();
  const row = [...items, ...items];
  return (
    <div
      aria-hidden="true"
      className={`relative z-[2] overflow-hidden border-y py-5 ${dark ? "border-cream/15 bg-navy text-cream" : "border-line bg-cream-2 text-navy"}`}
    >
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap text-[clamp(22px,3vw,40px)] font-bold tracking-[-0.03em]"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 38, ease: "linear", repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className={i % 2 ? "serif-it font-normal text-teal" : ""}>{t}</span>
            <span className="h-2 w-2 rounded-full bg-gold" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
