"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Counts up to `to` the first time it scrolls into view (GSAP tween). */
export function Counter({ to, suffix = "", display }: { to: number | null; suffix?: string; display: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node || to === null) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dec = (String(to).split(".")[1] || "").length;
    const obj = { v: 0 };
    node.textContent = "0" + suffix;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        gsap.to(obj, {
          v: to,
          duration: 1.6,
          ease: "power4.out",
          onUpdate: () => {
            node.textContent = obj.v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
          },
          onComplete: () => {
            node.textContent = display;
          },
        });
      },
      { threshold: 0.5 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [to, suffix, display]);
  return <span ref={el}>{display}</span>;
}
