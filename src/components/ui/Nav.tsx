"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/content";

const LINKS = [
  ["Metrics", "metrics"],
  ["Stack", "stack"],
  ["Work", "work"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;

/** Glide to a section with our own tween. The target is re-measured every
 *  frame, so sections that grow or shrink on the way can't make it overshoot. */
let glideRaf = 0;
function glide(el: HTMLElement, id: string) {
  cancelAnimationFrame(glideRaf);
  const target = () => Math.min(el.getBoundingClientRect().top + scrollY, document.documentElement.scrollHeight - innerHeight);
  const jump = (y: number) => scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
  const start = scrollY;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dur = reduce ? 0 : Math.min(1400, 500 + Math.abs(target() - start) * 0.12);
  const t0 = performance.now();
  const step = (now: number) => {
    const t = dur ? Math.min(1, (now - t0) / dur) : 1;
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    jump(start + (target() - start) * e);
    if (t < 1) glideRaf = requestAnimationFrame(step);
  };
  glideRaf = requestAnimationFrame(step);
  // a wheel or touch from the visitor takes over at once
  const stop = () => {
    cancelAnimationFrame(glideRaf);
    removeEventListener("wheel", stop);
    removeEventListener("touchstart", stop);
  };
  addEventListener("wheel", stop, { passive: true, once: true });
  addEventListener("touchstart", stop, { passive: true, once: true });
  try {
    history.replaceState(null, "", `#${id}`);
  } catch {}
}

export default function Nav({ home = true }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [onDark, setOnDark] = useState(false);
  const pre = home ? "" : "/";

  useEffect(() => {
    // Highlight the section that crosses the middle of the screen. The intro and
    // the pipeline have no menu entry, so nothing is highlighted there.
    let raf = 0;
    const measure = () => {
      raf = 0;
      setScrolled(scrollY > 40);
      // which section sits under the logo: navy sections get a cream logo so it never blends in
      let dark = false;
      document.querySelectorAll<HTMLElement>("section").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) dark = el.classList.contains("dark");
      });
      setOnDark(dark);
      if (!home) return;
      const mid = innerHeight * 0.45;
      let cur = "";
      document.querySelectorAll<HTMLElement>("main section[id], section[id]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) cur = el.id;
      });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "contact";
      setActive(LINKS.some(([, id]) => id === cur) ? cur : "");
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    // Same glide for every other in-page link (hero buttons, footer).
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      const id = a?.getAttribute("href")?.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      glide(el, id!);
    };
    if (home) document.addEventListener("click", click);
    return () => {
      document.removeEventListener("click", click);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, [home]);

  // Glide to a section instead of jumping, and never let the hash reload the
  // page (it can inside an embedded preview).
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string, closeMenu = false) => {
    if (!home) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const run = () => glide(el, id);
    if (closeMenu) {
      setOpen(false);
      document.body.style.overflow = "";
      requestAnimationFrame(run);
    } else run();
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50">
        <div className="wrap flex items-center justify-between gap-4">
          <a href={home ? "#top" : "/"} onClick={(e) => go(e, "top")} className="group flex items-center gap-3" aria-label={`${profile.full}, home`}>
            <span
              className={`grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-navy text-[14px] font-bold tracking-tight transition-all duration-700 group-hover:rotate-[360deg] ${
                onDark
                  ? "border-cream bg-cream text-navy shadow-[0_6px_20px_-6px_rgba(0,0,0,.55)]"
                  : scrolled
                    ? "bg-navy text-cream shadow-[0_6px_20px_-8px_rgba(23,43,70,.6)]"
                    : "text-navy"
              }`}
            >
              AA
            </span>
            <span className={`hidden font-semibold text-navy transition-opacity duration-500 sm:inline ${scrolled ? "opacity-0" : ""}`}>
              {profile.full}
            </span>
          </a>
          <nav
            aria-label="Sections"
            className={`hidden items-center gap-1 rounded-full p-1.5 transition-all duration-500 lg:flex ${scrolled ? "glass" : ""}`}
          >
            {LINKS.map(([n, id]) => (
              <a
                key={id}
                href={`${pre}#${id}`}
                onClick={(e) => go(e, id)}
                aria-current={active === id ? "true" : undefined}
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                  active === id ? "bg-navy text-cream" : "text-navy hover:bg-navy/5"
                }`}
              >
                {n}
              </a>
            ))}
            <a href={profile.resume} download="Ajaykumar_Arulrajakumar_Resume.pdf" className="ml-1 rounded-full bg-teal px-4 py-2 text-[14px] font-semibold text-white">
              Resume
            </a>
          </nav>
          <button
            className={`btn h-11 lg:hidden ${onDark ? "bg-cream text-navy shadow-[0_6px_20px_-6px_rgba(0,0,0,.55)]" : "btn-navy"}`}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>
      <div
        id="menu"
        role="dialog"
        aria-label="Menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col justify-center bg-cream px-[var(--gutter)] transition-[clip-path] duration-700 ${
          open ? "[clip-path:circle(150%_at_100%_0)]" : "pointer-events-none [clip-path:circle(0_at_100%_0)]"
        }`}
      >
        <button className="btn btn-ghost absolute right-[var(--gutter)] top-4" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
          Close
        </button>
        {LINKS.map(([n, id]) => (
          <a
            key={id}
            href={`${pre}#${id}`}
            onClick={(e) => (home ? go(e, id, true) : setOpen(false))}
            tabIndex={open ? 0 : -1}
            className="flex items-baseline gap-4 border-b border-line py-3 text-[clamp(34px,9vw,64px)] font-bold tracking-[-0.04em] text-navy"
          >
            {n}
          </a>
        ))}
        <a href={profile.resume} download className="btn btn-primary mt-8 self-start" tabIndex={open ? 0 : -1}>
          Resume
        </a>
      </div>
    </>
  );
}
