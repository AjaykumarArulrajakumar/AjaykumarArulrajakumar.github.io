"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { scene } from "@/lib/sceneState";

// The WebGL scene is lazy-loaded after first paint so text renders instantly.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Drives the shared 3D state from scroll and pointer, decides the rendering
 * tier (full, lite, or a static fallback) and mounts the scene when idle.
 */
export default function SceneShell() {
  const [mode, setMode] = useState<"pending" | "3d" | "fallback">("pending");

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 820px)").matches;
    const weak = (navigator.hardwareConcurrency || 4) <= 4 && matchMedia("(pointer: coarse)").matches;
    scene.reduced = reduced;
    scene.lite = small || weak;
    const go = () => setMode(webglOK() ? "3d" : "fallback");
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => number })
      .requestIdleCallback;
    if (ric) ric(go, { timeout: 1200 });
    else setTimeout(go, 300);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("no3d", mode === "fallback");
  }, [mode]);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
      const vh = innerHeight;
      const mid = vh * 0.5;
      let s = 0;
      let dark = 0;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        const i = Number(el.dataset.scene);
        if (r.top <= mid && r.bottom > mid) {
          // position of the viewport centre through this section, -0.5..0.5
          const f = (mid - r.top) / Math.max(1, r.height);
          s = i + Math.min(0.5, Math.max(-0.5, f - 0.5));
          // ease between neighbours only near the edges
          s = i + Math.sign(s - i) * Math.max(0, Math.abs(s - i) - 0.15) / 0.35 * 0.5;
        }
        if (el.classList.contains("dark")) {
          const ov = Math.max(0, Math.min(vh, r.bottom) - Math.max(0, r.top));
          dark += ov / vh;
        }
      });
      scene.section = s;
      scene.dark = Math.min(1, dark);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const onPointer = (e: PointerEvent) => {
      scene.px = (e.clientX / innerWidth) * 2 - 1;
      scene.py = (e.clientY / innerHeight) * 2 - 1;
    };
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (mode === "3d") return <Scene />;
  if (mode === "fallback")
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-70"
        style={{
          background:
            "radial-gradient(40% 40% at 78% 40%, rgba(57,127,120,.18), transparent 70%), radial-gradient(30% 30% at 85% 70%, rgba(214,198,165,.35), transparent 70%)",
        }}
      />
    );
  return null;
}
