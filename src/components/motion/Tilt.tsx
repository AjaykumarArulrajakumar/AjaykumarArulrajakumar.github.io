"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

/** Wraps content in a 3D card that leans toward the pointer and settles back on leave. */
export default function Tilt({
  children,
  className,
  max = 10,
  base = [0, 0],
  lift = 0,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  base?: [number, number];
  lift?: number;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 18 });
  const sy = useSpring(y, { stiffness: 160, damping: 18 });
  const rotateY = useTransform(sx, (v) => base[1] + v * max);
  const rotateX = useTransform(sy, (v) => base[0] - v * max);
  const z = useTransform(sx, (v) => Math.abs(v) * lift);
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, z, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
