"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/data/content";
import { asset } from "@/lib/asset";

/* Intro screen in the reel layout: the talking character stands in the centre in front of a huge faded first
   name, the name and role sit bottom-left, the actions bottom-right, and a round play button top-right. */
export default function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const first = profile.full.split(" ")[0].toUpperCase();

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const on = () => setPlaying(!el.paused && !el.ended);
    el.addEventListener("play", on);
    el.addEventListener("pause", on);
    el.addEventListener("ended", on);
    // never keep talking once the intro is scrolled away
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => {
      el.removeEventListener("play", on);
      el.removeEventListener("pause", on);
      el.removeEventListener("ended", on);
      io.disconnect();
    };
  }, []);

  const toggle = () => {
    const el = v.current!;
    if (el.paused || el.ended) {
      if (el.ended) el.currentTime = 0;
      el.muted = false;
      el.play().catch(() => {
        el.muted = true;
        el.play();
      });
    } else el.pause();
  };

  return (
    <section id="top" data-scene="0" className="sec relative min-h-[max(100svh,640px)] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 40%, #fbf6ea, transparent 70%), radial-gradient(50% 45% at 92% 95%, #e6ded0, transparent 70%)",
        }}
      />

      {/* ghost first name */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 z-[2] select-none text-center font-bold leading-none tracking-[-0.06em] text-navy/[0.07]"
        style={{ fontSize: "clamp(84px,17.5vw,300px)", top: "calc(26.5svh - 0.13 * clamp(84px,17.5vw,300px))" }}
        initial={reduce ? false : { opacity: 0, y: 40, letterSpacing: "0.04em" }}
        animate={{ opacity: 1, y: 0, letterSpacing: "-0.06em" }}
        transition={{ duration: 1.6, ease }}
      >
        {first}
      </motion.div>

      {/* talking character */}
      <motion.div
        className="absolute bottom-0 left-1/2 z-[3] h-[min(86svh,860px)] max-h-[calc(100%-96px)] -translate-x-1/2 aspect-[4/5]"
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease }}
      >
        <video
          ref={v}
          className="h-full w-full cursor-pointer object-contain object-bottom"
          playsInline
          preload="metadata"
          poster={asset("/hero/poster.jpg")}
          onClick={toggle}
          aria-label={`${profile.full}'s animated character introducing himself`}
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, #000 12%, #000 84%, transparent 100%), linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 12%, #000 84%, transparent 100%), linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        >
          <source src={asset("/hero/hero.webm")} type="video/webm" />
          <source src={asset("/hero/hero.mp4")} type="video/mp4" />
        </video>
      </motion.div>

      {/* round play / pause, top right */}
      <button
        onClick={toggle}
        aria-label={playing ? "Pause intro video" : "Play intro video"}
        aria-pressed={playing}
        className="absolute right-[clamp(16px,4vw,56px)] top-24 z-[6] grid h-14 w-14 place-items-center rounded-full bg-navy text-cream shadow-[0_14px_30px_-12px_rgba(23,43,70,.7)] transition-transform hover:scale-105"
      >
        {playing ? (
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M4.5 2.5l9 5.5-9 5.5z" />
          </svg>
        )}
      </button>

      {/* bottom row: name and role left, actions right */}
      <div className="content wrap pointer-events-none relative !z-[5] flex min-h-[max(100svh,640px)] flex-col justify-end pb-[clamp(28px,6svh,72px)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="pointer-events-auto">
            <h1 className="legible mt-2 text-[clamp(46px,7.4vw,124px)] font-bold leading-[0.9] tracking-[-0.05em] text-navy">
              <span className="sr-only">{profile.full}, </span>
              {["Data", "Analyst."].map((w, i) => (
                <motion.span
                  key={w}
                  className={`block ${i === 1 ? "serif-it font-normal text-teal" : ""}`}
                  initial={reduce ? false : { opacity: 0, y: "50%", rotateX: -50 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 1.1, delay: 0.6 + i * 0.1, ease }}
                >
                  {w}
                </motion.span>
              ))}
            </h1>
            <motion.p
              className="legible mt-3 text-[clamp(14px,1.1vw,17px)] font-semibold text-charcoal"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.9 }}
            >
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="relative inline-flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
                </span>
                Open to work | {profile.city}
              </span>
            </motion.p>
          </div>
          <motion.div
            className="pointer-events-auto flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease }}
          >
            <a href="#work" className="btn btn-primary">
              Explore work
            </a>
            <a href="#contact" className="btn btn-ghost hero-chip">
              Let&apos;s talk
            </a>
            <a href={profile.resume} download="Ajaykumar_Arulrajakumar_Resume.pdf" className="btn btn-ghost hero-chip">
              Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
