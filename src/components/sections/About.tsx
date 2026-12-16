"use client";

import { useEffect, useRef, useState } from "react";
import { profile, certifications } from "@/data/content";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/motion/SplitWords";
import { asset } from "@/lib/asset";

const APPROACH = [
  ["Start from the decision", "Every analysis begins with what a manager has to decide, so the output is a recommendation, not a pile of charts."],
  ["Prove it", "Findings are tested (chi-square, Mann-Whitney, Welch t-test) and reconciled back to the source numbers before they are shared."],
  ["Say what the data can't", "Each case study ends with its caveat, and synthetic data is always labelled as synthetic."],
];

function DocViewer({ doc, onClose }: { doc: { label: string; file: string } | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!doc) return;
    closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [doc, onClose]);
  if (!doc) return null;
  const root = (window as unknown as { __ROOT__?: string }).__ROOT__;
  const src = root ? root + doc.file.replace(/^\//, "") : doc.file;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.label}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-deep/90 p-4"
      onClick={onClose}
    >
      <div className="relative max-h-full w-full max-w-[1000px] overflow-auto rounded-2xl bg-white p-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 flex items-center justify-between px-1">
          <p className="font-semibold text-navy">{doc.label}</p>
          <button ref={closeRef} onClick={onClose} className="rounded-full bg-navy px-4 py-1.5 text-[13px] font-semibold text-cream">
            Close
          </button>
        </div>
        <img src={src} alt={doc.label} className="mx-auto h-auto max-h-[82vh] w-auto max-w-full rounded-lg" />
      </div>
    </div>
  );
}

export default function About() {
  const [doc, setDoc] = useState<{ label: string; file: string } | null>(null);
  return (
    <section id="about" data-scene="5" className="sec cream2 pt-[clamp(88px,8vw,120px)] pb-[clamp(56px,6vw,96px)]">
      <div className="content wrap">
        <SectionHead index="05" label="About me" title="The person behind" accent="the numbers." />
        <div className="grid items-start gap-12 lg:grid-cols-[420px_minmax(0,1fr)]">
          <Reveal>
            <div className="relative isolate mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[32px]">
              <div className="absolute inset-0 rounded-[32px] bg-gradient-to-b from-cream-2 to-gold/40" />
              <img src={asset("/hero/poster.jpg")} alt={`${profile.full}'s animated character`} className="relative h-full w-full object-contain mix-blend-multiply" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <ScrollWords
                text={`Hi, I'm Ajaykumar. ${profile.summary}`}
                className="legible text-[clamp(19px,1.6vw,23px)] font-semibold leading-snug tracking-[-0.02em] text-navy"
              />
            </Reveal>
            <Reveal delay={0.05}>
              <p className="legible mt-5 max-w-[62ch] text-[17px] font-medium leading-[1.65] text-charcoal">
                I understand payments, disputes, SLAs and supply chains from the inside, so I know what the numbers mean
                and what leadership will do with them.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {APPROACH.map(([h, t], i) => (
                <Reveal key={h} delay={i * 0.06}>
                  <div className="glass h-full rounded-[22px] p-5">
                    <p className="font-mono text-[12px] text-teal">0{i + 1}</p>
                    <p className="mt-2 font-bold text-navy">{h}</p>
                    <p className="mt-2 text-[14px] leading-relaxed text-charcoal">{t}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <dl className="legible mt-10 grid gap-x-8 gap-y-5 border-t border-navy/15 pt-6 sm:grid-cols-2">
                {[
                  ["Location", profile.city],
                  ["Education", "MSc Logistics, Materials and Supply Chain Management, Nottingham Trent University"],
                  ["Most recent", "Customer Solutions Specialist, PayPal (Jul 2024 to Jul 2026)"],
                  ["Languages", "English, Hindi, Tamil, Kannada, Tulu"],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="eyebrow text-teal">{k}</dt>
                    <dd className="mt-1.5 text-[16px] font-semibold leading-snug text-navy">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="legible mt-8 border-t border-navy/15 pt-6">
                <p className="eyebrow mb-3 text-teal">Certifications</p>
                <ul className="divide-y divide-line">
                  {certifications.map((c) => {
                    const docs = ("docs" in c ? c.docs : []) as { label: string; file: string }[];
                    return (
                      <li key={c.name} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                        <span className="font-semibold text-navy">{c.name}</span>
                        <span className="text-[14px] font-medium text-charcoal">
                          {c.issuer} | {c.date}
                        </span>
                        <span className="ml-auto flex flex-wrap gap-x-4 gap-y-1">
                          {docs.map((d) => (
                            <button
                              key={d.file}
                              onClick={() => setDoc({ label: docs.length > 1 ? `${c.name}: ${d.label}` : c.name, file: d.file })}
                              className="text-[13px] font-semibold text-teal underline-offset-4 hover:underline"
                            >
                              {docs.length > 1 ? `View ${d.label.replace(/ certificate$/i, "").toLowerCase()}` : "View"}
                            </button>
                          ))}
                          {docs.length === 0 && "link" in c && c.link ? (
                            <a
                              href={c.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[13px] font-semibold text-teal underline-offset-4 hover:underline"
                            >
                              View
                            </a>
                          ) : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <DocViewer doc={doc} onClose={() => setDoc(null)} />
    </section>
  );
}
