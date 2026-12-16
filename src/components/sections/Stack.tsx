"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { skills, skillFamilies } from "@/data/content";
import { scene } from "@/lib/sceneState";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import SkillIcon from "@/components/ui/SkillIcon";

/** One shade per family, darkest to lightest, all from the site palette. */
const SHADE: Record<string, { tile: string; text: string; dot: string; edge: string }> = {
  Query: { tile: "bg-navy", text: "text-cream", dot: "bg-navy", edge: "#0b1626" },
  Code: { tile: "bg-[#3a5578]", text: "text-cream", dot: "bg-[#3a5578]", edge: "#22385a" },
  Visualise: { tile: "bg-teal", text: "text-cream", dot: "bg-teal", edge: "#245650" },
  "AI and automation": { tile: "bg-gold", text: "text-navy", dot: "bg-gold", edge: "#a8946b" },
  Methods: { tile: "bg-[#e7e0d2]", text: "text-navy", dot: "bg-[#d6d0c4]", edge: "#bdb5a4" },
  Domain: { tile: "bg-[#fffdf8] ring-1 ring-navy/15", text: "text-navy", dot: "bg-[#fffdf8]", edge: "#d6d0c4" },
};
const ORDER = ["Query", "Code", "Visualise", "AI and automation", "Methods", "Domain"];

export default function Stack() {
  const [fam, setFam] = useState<string>("All");
  const [sel, setSel] = useState(skills[0]);
  const reduce = useReducedMotion();
  const sorted = [...skills].sort((a, b) => ORDER.indexOf(a.family) - ORDER.indexOf(b.family));
  const pick = (s: (typeof skills)[number]) => {
    setSel(s);
    scene.hoverSkill = s.sym;
  };
  return (
    <section id="stack" data-scene="2" className="sec pt-[clamp(88px,8vw,120px)] pb-[clamp(56px,6vw,96px)]">
      <div className="content wrap">
        <SectionHead
          index="02"
          label="Technical stack"
          title="The tools,"
          accent="connected."
          lede="The tools I work with, the methods I rely on, and the industries I know from the inside."
        />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
        <div>
          <Reveal>
            <div role="group" aria-label="Filter tools" className="mb-6 flex flex-wrap gap-1.5">
              {["All", ...skillFamilies].map((f) => (
                <button
                  key={f}
                  aria-pressed={fam === f}
                  onClick={() => setFam(f)}
                  className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                    fam === f ? "bg-navy text-cream" : "bg-[#fffdf8] text-navy ring-1 ring-line"
                  }`}
                >
                  {f !== "All" && <span className={`h-2.5 w-2.5 rounded-[3px] ring-1 ring-navy/20 ${SHADE[f]?.dot}`} />}
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
          <div className="py-1">
          <ul
            className="grid grid-cols-4 gap-2 sm:gap-3 md:grid-cols-6 lg:grid-cols-8"
            onPointerLeave={() => (scene.hoverSkill = null)}
          >
            {sorted.map((s, i) => {
              const on = fam === "All" || s.family === fam;
              const sh = SHADE[s.family] ?? SHADE.Domain;
              const active = sel.sym === s.sym;
              return (
                <motion.li
                  key={s.sym}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ duration: 0.8, delay: (i % 6) * 0.05 + Math.floor(i / 6) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.button
                    onPointerEnter={() => pick(s)}
                    onFocus={() => pick(s)}
                    onClick={() => pick(s)}
                    aria-pressed={active}
                    animate={reduce ? undefined : { y: active ? -4 : 0, scale: on ? 1 : 0.94, opacity: on ? 1 : 0.22 }}
                    whileHover={reduce ? undefined : { y: -4 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className={`relative flex aspect-square w-full flex-col justify-between rounded-2xl p-3 text-left ${sh.tile} ${sh.text} ${
                      active ? "ring-2 ring-gold" : ""
                    }`}
                    style={{
                      boxShadow: active ? "0 14px 28px -14px rgba(23,43,70,.45)" : "0 6px 14px -10px rgba(23,43,70,.35)",
                    }}
                  >
                    <span className="flex items-start justify-between">
                      <span aria-hidden="true" />
                      <SkillIcon sym={s.sym} logo={s.logo} size={24} />
                    </span>
                    <span>
                      <span className="block text-[24px] font-bold leading-none tracking-tight">{s.sym}</span>
                      <span className="mt-1 block truncate text-[11px] opacity-85">{s.name}</span>
                    </span>
                  </motion.button>
                </motion.li>
              );
            })}
          </ul>
          </div>
        </div>
        <div className="lg:flex lg:items-center">
          <div className="w-full rounded-[28px] bg-[#fffdf8]/95 p-7 shadow-[0_30px_60px_-30px_rgba(23,43,70,.45)] ring-1 ring-line" aria-live="polite">
            <div className="mb-5 grid h-24 w-24 place-items-center rounded-3xl bg-teal/10 text-teal shadow-[0_20px_40px_-24px_rgba(57,127,120,.8)]">
              <SkillIcon sym={sel.sym} logo={sel.logo} size={52} />
            </div>
            <p className="eyebrow text-teal">{sel.family}</p>
            <p className="mt-3 text-[40px] font-bold leading-none tracking-[-0.04em] text-navy">{sel.name}</p>
            <p className="mt-4 leading-relaxed text-charcoal">{sel.desc}</p>
            <p className="mt-5 border-t border-line pt-4 text-[14px] text-mute">
              <b className="text-navy">Used in:</b> {sel.usedIn}
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
