"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "@/data/content";
import { Reveal, SectionHead } from "@/components/ui/Reveal";

type E = (typeof experience)[number];

function Card({ e }: { e: E }) {
  return (
    <div className={`rounded-[20px] p-5 ${e.kind === "edu" ? "bg-teal/10 ring-1 ring-teal/20" : "glass"}`}>
      <p className={`eyebrow text-[10px] ${e.kind === "edu" ? "text-teal" : "text-navy/80"}`}>{e.kind === "edu" ? "Education" : "Work"}</p>
      <h3 className="mt-1.5 text-[18px] font-bold leading-tight tracking-[-0.02em] text-navy">{e.title}</h3>
      <p className="mt-1 text-[14px] text-mute">{e.place}</p>
      {e.details.length > 0 && <p className="mt-3 text-[14px] leading-relaxed text-charcoal">{e.details[0]}</p>}
      {e.details.length > 1 && (
        <details className="mt-2 text-[14px] text-charcoal">
          <summary className="cursor-pointer list-none font-mono text-[12px] text-teal">More +</summary>
          <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed">
            {e.details.slice(1).map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const years = Array.from(new Set(experience.map((e) => e.endYear)));
  return (
    <section id="experience" data-scene="6" className="sec pt-[clamp(88px,8vw,120px)] pb-[clamp(56px,6vw,96px)]">
      <div className="content wrap">
        <SectionHead
          index="06"
          label="Experience"
          title="Education and work,"
          accent="one path."
          lede="Grouped by the year each one ended."
        />
        <div ref={ref} className="relative mx-auto max-w-[1100px]">
          <div className="absolute bottom-0 left-[27px] top-0 w-px bg-line md:left-1/2" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-[27px] top-0 w-px origin-top bg-teal md:left-1/2" />
          <div className="mb-6 hidden grid-cols-[1fr_120px_1fr] md:grid">
            <span className="eyebrow text-right text-mute">Education</span>
            <span />
            <span className="eyebrow text-mute">Work</span>
          </div>
          {years.map((y) => {
            const edu = experience.filter((e) => e.endYear === y && e.kind === "edu");
            const work = experience.filter((e) => e.endYear === y && e.kind === "work");
            return (
              <Reveal key={y} className="relative mb-8 grid grid-cols-[56px_minmax(0,1fr)] gap-x-4 gap-y-3 md:grid-cols-[1fr_120px_1fr] md:gap-x-0">
                <div className="row-span-2 md:order-2 md:row-span-1 md:text-center">
                  <span className="relative z-[1] inline-block bg-cream py-1 text-[20px] font-bold tracking-[-0.04em] text-navy md:px-3 md:text-[36px]">
                    {y}
                  </span>
                </div>
                <div className="grid content-start gap-3 md:order-1 md:pr-2">
                  {edu.map((e) => (
                    <div key={e.title} className="md:ml-auto md:w-full md:max-w-[440px]">
                      <Card e={e} />
                    </div>
                  ))}
                </div>
                <div className="col-start-2 grid content-start gap-3 md:order-3 md:col-start-auto md:pl-2">
                  {work.map((e) => (
                    <div key={e.title} className="md:max-w-[440px]">
                      <Card e={e} />
                    </div>
                  ))}
                </div>
              </Reveal>
            );
          })}
          <Reveal className="relative z-[1] mx-auto max-w-[440px] rounded-[22px] border-[1.5px] border-dashed border-gold-deep/50 bg-cream p-6 text-center md:ml-auto md:mr-auto">
            <p className="font-mono text-[12px] text-mute">Next</p>
            <p className="text-[22px] font-semibold tracking-tight text-navy">Your team?</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
