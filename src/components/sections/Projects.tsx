"use client";

import { pageHref } from "@/lib/asset";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { projects, profile } from "@/data/content";
import { comparison, scene } from "@/lib/sceneState";
import { SectionHead } from "@/components/ui/Reveal";
import Tilt from "@/components/motion/Tilt";

type P = (typeof projects)[number];

/** Industry groups for the filter chips, keyed by each project's tag. */
const INDUSTRY: Record<string, string> = {
  "E-commerce": "E-commerce",
  Financial: "Fintech & payments",
  Aviation: "Aviation",
  "Food & Q-commerce": "Food & quick commerce",
  "AI automation": "AI & automation",
  FMCG: "Retail & inventory",
  "Marketing automation": "Sales & marketing automation",
  "Revenue analytics": "Revenue analytics",
};
const industryOf = (p: P) => INDUSTRY[p.tag] ?? p.tag;

/** Up to three headline numbers: comparisons first, then the rest. */
function kpis(p: P) {
  const withCmp = p.findings.filter((f) => comparison(f.value));
  const rest = p.findings.filter((f) => !comparison(f.value));
  return [...withCmp, ...rest].slice(0, 3);
}

function setBars(p: P) {
  const vals = p.findings.flatMap((f) => comparison(f.value) ?? []).map(Math.abs);
  const m = Math.max(...vals, 1);
  scene.bars = vals.length ? vals.slice(0, 8).map((v) => v / m) : null;
}

const ease = [0.16, 1, 0.3, 1] as const;

/** Full-size chart view with previous/next, opened by clicking a chart. */
function ChartZoom({ p, k, setK, src }: { p: P; k: number | null; setK: (k: number | null) => void; src: (f: string) => string }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = p.charts.length;
  useEffect(() => {
    if (k === null) return;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setK(null);
      if (e.key === "ArrowRight") setK((k + 1) % n);
      if (e.key === "ArrowLeft") setK((k - 1 + n) % n);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [k, n, setK]);
  const c = k === null ? null : p.charts[k];
  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {c && k !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={c.caption}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-deep/90 p-3 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setK(null)}
        >
          <motion.figure
            key={c.file}
            className="relative w-full max-w-[1180px] rounded-2xl bg-white p-3 shadow-2xl sm:p-5"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <figcaption className="text-[16px] font-semibold leading-snug text-navy sm:text-[18px]">
                {c.caption}
              </figcaption>
              <button ref={closeRef} onClick={() => setK(null)} className="shrink-0 rounded-full bg-navy px-4 py-1.5 text-[13px] font-semibold text-cream">
                Close
              </button>
            </div>
            <img src={src(c.file)} alt={c.caption} className="max-h-[78vh] w-full object-contain" />
            {n > 1 && (
              <div className="mt-3 flex justify-between gap-3">
                <button onClick={() => setK((k - 1 + n) % n)} className="btn btn-ghost">Previous chart</button>
                <button onClick={() => setK((k + 1) % n)} className="btn btn-ghost">Next chart</button>
              </div>
            )}
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Every chart of a project shown at once, each on its own tilting card. Hover grows a chart 30%, click opens it full size. */
function ChartGrid({ p }: { p: P }) {
  const reduce = useReducedMotion();
  const [zoom, setZoom] = useState<number | null>(null);
  const root = typeof window !== "undefined" ? ((window as unknown as { __ROOT__?: string }).__ROOT__ ?? "/") : "/";
  const src = (f: string) => (root !== "/" ? root + f.replace(/^\//, "") : f);
  const rows = Math.ceil(p.charts.length / 2);
  return (
    <div className="grid content-start gap-x-6 gap-y-7 sm:grid-cols-2">
      {p.charts.map((c, j) => {
        const lastRow = Math.floor(j / 2) === rows - 1 && rows > 1;
        const origin = `${j % 2 ? "right" : "left"} ${lastRow ? "bottom" : "top"}`;
        return (
          <motion.figure
            key={c.file}
            className="relative"
            initial={reduce ? false : { opacity: 0, x: 50, rotateY: -30, z: -100 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, z: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.85, delay: 0.15 + j * 0.12, ease }}
            style={{ transformPerspective: 1200, zIndex: 1 }}
            whileHover={{ zIndex: 30 }}
          >
            <motion.button
              type="button"
              onClick={() => setZoom(j)}
              aria-label={`Enlarge chart: ${c.caption}`}
              className="group block w-full cursor-zoom-in text-left"
              style={{ transformOrigin: origin }}
              whileHover={reduce ? undefined : { scale: 1.3 }}
              transition={{ duration: 0.35, ease }}
            >
              <Tilt max={10} base={[4, j % 2 ? 6 : -6]} className="rounded-[20px] shadow-[0_34px_60px_-38px_rgba(23,43,70,.6)] group-hover:shadow-[0_40px_80px_-30px_rgba(23,43,70,.55)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-white ring-1 ring-line">
                  <img src={src(c.file)} alt={c.caption} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain p-3" />
                  
                </div>
              </Tilt>
            </motion.button>
            <figcaption className="mt-3 flex items-start gap-3">
              <span className="text-[15px] font-medium leading-snug text-navy">{c.caption}</span>
            </figcaption>
          </motion.figure>
        );
      })}
      <ChartZoom p={p} k={zoom} setK={setZoom} src={src} />
    </div>
  );
}

const FEATURED = ["ai-rca-assistant", "airline-cascade", "food-delivery"];
const MORE_ORDER = ["ai-review-triage", "n8n-sales-funnel", "payments-churn", "shopnest", "retail-inventory"];
const bySlug = (s: string) => projects.find((p) => p.slug === s);
const featured = FEATURED.map(bySlug).filter(Boolean) as P[];
const more = [
  ...(MORE_ORDER.map(bySlug).filter(Boolean) as P[]),
  ...projects.filter((p) => !FEATURED.includes(p.slug) && !MORE_ORDER.includes(p.slug)),
];

/** One project as a wide story card: problem, what I found, what I'd do, then every chart. */
function Card({ p, first = false }: { p: P; first?: boolean }) {
  const reduce = useReducedMotion();
  const teal = p.tone === "teal";
  const rise = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -12% 0px" },
    transition: { duration: 0.75, delay: d * 0.08, ease },
  });
  return (
    <motion.article
      onPointerEnter={() => setBars(p)}
      className={`relative overflow-hidden rounded-[30px] ${first ? "rounded-tl-none" : ""} bg-[#fffdf8] p-6 ring-1 ring-line shadow-[0_30px_70px_-45px_rgba(23,43,70,.55)] md:p-10`}
    >
      <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em]">
        <span className={teal ? "text-teal" : "text-navy"}>{industryOf(p)}</span>
        <span
          className={`rounded-full px-2.5 py-1 normal-case tracking-normal ${
            p.synthetic ? "bg-gold/35 text-[#6e5626]" : "bg-teal/12 text-teal"
          }`}
        >
          {p.dataLabel}
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h3 className="max-w-[22ch] text-[clamp(28px,3.2vw,46px)] font-bold leading-[1.03] tracking-[-0.04em] text-navy">
          {p.title.split(" ").map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "105%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: 0.1 + i * 0.04, ease }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h3>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href={pageHref("projects", p.slug)} className={`btn ${teal ? "btn-primary" : "btn-navy"}`}>
            Open case study
          </a>
          <a href={p.repo ?? profile.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Code on GitHub
          </a>
        </div>
      </div>

      <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-7">
        <motion.div {...rise(1)}>
          <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold-deep">The problem</h4>
          <p
            className="mt-3 text-[15.5px] leading-[1.6] text-charcoal [&_b]:font-semibold [&_b]:text-navy"
            dangerouslySetInnerHTML={{ __html: p.problem }}
          />
        </motion.div>
        <motion.div {...rise(2)}>
          <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold-deep">What I found</h4>
          <p
            className="mt-3 text-[15.5px] leading-[1.6] text-charcoal [&_b]:font-semibold [&_b]:text-navy"
            dangerouslySetInnerHTML={{ __html: p.result }}
          />
          <dl className="mt-5 grid gap-2.5">
            {kpis(p).map((f) => (
              <div key={f.label} className="border-l-2 border-gold pl-3">
                <dd className="text-[17px] font-bold leading-tight tracking-[-0.02em] text-gold-deep">{f.value}</dd>
                <dt className="mt-0.5 text-[13px] leading-snug text-charcoal">{f.label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>
        <motion.div {...rise(3)}>
          <h4 className="font-mono text-[12px] uppercase tracking-[0.16em] text-gold-deep">What I recommend</h4>
          <ul className="mt-3 grid gap-3">
            {p.recommendations.slice(0, 3).map((r) => (
              <li key={r} className="flex gap-3 text-[15.5px] leading-[1.55] text-charcoal">
                <span aria-hidden="true" className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full ${teal ? "bg-teal" : "bg-navy"}`} />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.tools.slice(0, 4).map((t) => (
              <span key={t} className="rounded-full bg-cream px-3 py-1 text-[13px] text-charcoal ring-1 ring-line">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-10 border-t border-line pt-9">
        <ChartGrid p={p} />
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reduce = useReducedMotion();
  const [showMore, setShowMore] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState<P>(featured[0]);
  const tabs = showMore ? [...featured, ...more] : featured;
  const pick = (p: P) => setCur(p);

  useEffect(() => {
    setBars(cur);
  }, [cur]);

  return (
    <section id="work" data-scene="4" className="sec pt-[clamp(88px,8vw,120px)] pb-[clamp(56px,6vw,96px)]">
      <div className="content wrap">
        <SectionHead
          index="04"
          label="Featured projects"
          title="Things I've"
          accent="analysed."
          lede="AI automation and real operations data from the industries I worked in. Every project says whether its data is real or synthetic."
        />

        <div className="relative z-[1] -mb-px flex items-end gap-1 overflow-x-auto pt-3 [scrollbar-width:none]" role="tablist" aria-label="Projects">
          {tabs.map((p, i) => {
            const on = cur.slug === p.slug;
            const teal = p.tone === "teal";
            return (
              <button
                key={p.slug}
                role="tab"
                title={p.title}
                aria-selected={on}
                onClick={(e) => {
                  pick(p);
                  e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                }}
                className={`group relative flex shrink-0 items-center gap-2.5 rounded-t-[16px] px-5 text-[14px] sm:min-w-0 sm:max-w-[240px] sm:flex-1 sm:shrink font-semibold transition-all ${
                  on
                    ? "bg-[#fffdf8] py-3.5 text-navy shadow-[0_-10px_24px_-18px_rgba(23,43,70,.5)] ring-1 ring-line [clip-path:inset(-20px_-20px_0_-20px)]"
                    : "bg-[#e9e2d4] py-2.5 text-charcoal hover:bg-[#f1ebdf]"
                } ${i === featured.length ? "sm:ml-3" : ""}`}
              >
                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${teal ? "bg-teal" : "bg-navy"} ${on ? "" : "opacity-50"}`} />
                <span className="truncate whitespace-nowrap">{p.short}</span>
              </button>
            );
          })}
        </div>

        <div ref={moreRef}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cur.slug}
              role="tabpanel"
              initial={reduce ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease }}
            >
              <Card p={cur} first={tabs[0] === cur} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            aria-expanded={showMore}
            onClick={() => {
              if (showMore) {
                setShowMore(false);
                if (!featured.includes(cur)) pick(featured[0]);
              } else {
                setShowMore(true);
                pick(more[0]);
              }
              document.querySelector("#work [role=tablist]")?.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "center" });
            }}
            className="btn btn-navy"
          >
            {showMore ? "Show fewer projects" : `View more projects (${more.length})`}
          </button>
        </div>
      </div>
    </section>
  );
}
