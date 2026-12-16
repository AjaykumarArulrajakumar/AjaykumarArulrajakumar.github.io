"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <section id="contact" data-scene="7" className="sec dark flex min-h-svh items-center pt-[clamp(88px,8vw,120px)] pb-[clamp(56px,6vw,96px)]">
      <div className="content wrap text-center">
        <Reveal>
          <p className="eyebrow text-gold">07 | Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-[14ch] text-[clamp(48px,8.4vw,132px)] font-bold leading-[0.92] tracking-[-0.055em]">
            Let&apos;s put the data <span className="serif-it text-gold">to work.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-[56ch] text-[17px] leading-relaxed text-cream/85">{profile.openTo}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="glass mx-auto mt-10 flex w-fit max-w-full flex-wrap items-center justify-center gap-2 rounded-full p-2 pl-6">
            <a href={`mailto:${profile.email}`} className="truncate text-[clamp(16px,2vw,22px)] font-semibold text-cream">
              {profile.email}
            </a>
            <button onClick={copy} className="btn h-11 bg-gold text-navy" aria-live="polite">
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className="btn btn-ghost" href={profile.tel}>
              Call {profile.phone}
            </a>
            <a className="btn btn-ghost" href={profile.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn btn-primary" href={profile.resume} download="Ajaykumar_Arulrajakumar_Resume.pdf">
              Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
