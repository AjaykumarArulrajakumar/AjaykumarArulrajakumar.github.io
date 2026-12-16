"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHead } from "@/components/ui/Reveal";

/* The five stages, each illustrated with what actually happened in the ShopNest deep dive. */
const STAGES = [
  { k: "Raw data", t: "Nine Olist marketplace tables, 2016 to 2018.", ex: "96,455 delivered orders, loaded as CSVs into DuckDB." },
  { k: "Cleaning", t: "Parse timestamps, one review and one main seller per order.", ex: "Seller-to-customer distance added with the Haversine formula." },
  { k: "Analysis", t: "13 SQL queries, then chi-square and Mann-Whitney tests in Python.", ex: "Orders whose seller missed the ship-by date were 3.9 times as likely to arrive late." },
  { k: "Visualisation", t: "Charts whose titles state the finding, plus the Power BI capstone.", ex: 'Chart title: "Where the time goes: late orders lose it with the carrier."' },
  { k: "Insights", t: "A recommendation leadership can act on, with its trade-off.", ex: "Fix São Paulo to Rio first: one route holds 17.6% of late orders." },
];

export default function Pipeline() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 60%",
        end: "bottom 85%",
        scrub: reduce ? false : 0.6,
        onUpdate: (st) => {
          const p = st.progress;
          if (bar.current) bar.current.style.transform = `scaleX(${p})`;
          setActive(Math.min(STAGES.length - 1, Math.floor(p * STAGES.length)));
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="pipeline" data-scene="3" className="sec dark pt-[clamp(88px,8vw,120px)] pb-[clamp(56px,6vw,96px)]">
      <div className="content wrap">
        <SectionHead
          dark
          index="03"
          label="Data pipeline"
          title="From raw rows"
          accent="to a decision."
          lede="How every project here runs, shown with the ShopNest delivery deep dive."
        />
        <div className="relative">
          <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-cream/15 md:block" />
          <div ref={bar} className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-gold md:block" style={{ transform: "scaleX(0)" }} />
          <ol className="relative grid gap-4 md:grid-cols-5">
            {STAGES.map((s, i) => (
              <li key={s.k} className={`transition-all duration-700 ${i <= active ? "opacity-100" : "opacity-40"}`}>
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full font-mono text-[13px] transition-colors duration-500 ${
                    i <= active ? "bg-gold text-navy" : "bg-navy-2 text-cream/85 ring-1 ring-cream/20"
                  }`}
                >
                  0{i + 1}
                </span>
                <div className={`glass mt-5 rounded-[22px] p-5 transition-transform duration-700 ${i === active ? "-translate-y-2" : ""}`}>
                  <p className="text-[20px] font-bold tracking-tight text-cream">{s.k}</p>
                  <p className="mt-2 text-[14px] leading-snug text-cream/85">{s.t}</p>
                  <p className="mt-3 border-t border-cream/10 pt-3 text-[13px] leading-snug text-gold">{s.ex}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
