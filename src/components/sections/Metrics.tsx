"use client";

import { motion, useReducedMotion } from "motion/react";
import { metrics } from "@/data/content";
import { Counter } from "@/components/ui/Counter";
import { SectionHead } from "@/components/ui/Reveal";
import Tilt from "@/components/motion/Tilt";

/** Line icons (24px grid) for each metric's category. */
const ICONS: Record<string, string> = {
  database:
    '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  sparkles:
    '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  plane:
    '<path d="M17.8 19.2L16 11l3.5-3.5c1.5-1.5 2-3.5 1.5-4.5-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  package:
    '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/><path d="M7.5 5.5l9 5"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  badge:
    '<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/><path d="M9.5 9l1.8 1.8L15 7.5"/>',
  trophy:
    '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
  chart:
    '<path d="M4 20h16"/><rect x="6" y="11" width="3" height="7" rx="1"/><rect x="11" y="7" width="3" height="11" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
};

export default function Metrics() {
  const reduce = useReducedMotion();
  return (
    <section id="metrics" data-scene="1" className="sec dark pt-[clamp(88px,8vw,120px)] pb-[clamp(56px,6vw,96px)]">
      <div className="content wrap">
        <SectionHead
          dark
          index="01"
          label="Analytical metrics"
          title="Numbers behind"
          accent="the work."
          lede="Every figure here comes from a finished project, a past role or a certificate on this page."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="h-full"
              style={{ transformOrigin: "50% 100%", transformPerspective: 1200 }}
              initial={reduce ? false : { opacity: 0, rotateX: -72, y: 60, z: -120 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0, z: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 1.05, delay: (i % 4) * 0.12 + Math.floor(i / 4) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Tilt max={14} lift={26} className="h-full">
                <article
                  className="metric-card group relative flex h-full min-h-[200px] flex-col justify-between rounded-[26px] p-5 md:p-6"
                >
                  <span aria-hidden className="metric-face absolute inset-0 rounded-[26px]" />
                  <span aria-hidden className="metric-sheen absolute inset-0 rounded-[26px]" />

                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <motion.span
                        className="metric-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-6 w-6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.7}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden
                          dangerouslySetInnerHTML={{ __html: ICONS[m.icon] ?? ICONS.database }}
                        />
                      </motion.span>
                      <span className="text-[11px] font-semibold uppercase leading-tight tracking-[0.14em] text-cream">
                        {m.category}
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-4">
                    <p className="text-[clamp(38px,3.6vw,54px)] font-extrabold leading-none tracking-[-0.05em] text-gold">
                      <Counter to={m.to} suffix={m.suffix} display={m.display} />
                    </p>
                    <p className="mt-3 font-semibold text-cream">{m.label}</p>
                    <p className="mt-1 text-[13px] leading-snug text-cream/85">
                      {m.caption}. {m.detail}.
                    </p>
                  </div>
                </article>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
