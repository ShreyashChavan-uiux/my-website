"use client";

import { motion, useReducedMotion, useSpring, useMotionValue } from "framer-motion";
import { type ReactNode } from "react";

// Springs per DESIGN.md: 260/24 for entrances, 300/30 for hovers
const ENTRANCE = { type: "spring" as const, stiffness: 260, damping: 24 };
const HOVER = { type: "spring" as const, stiffness: 300, damping: 30 };

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  const preferReduce = useReducedMotion();
  if (preferReduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.05 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const preferReduce = useReducedMotion();
  if (preferReduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: ENTRANCE },
      }}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const preferReduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, HOVER);
  const sry = useSpring(ry, HOVER);

  if (preferReduce) return <div className={className}>{children}</div>;

  return (
    <div
      className={className}
      style={{ perspective: 1000 }}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        rx.set(y * -12);
        ry.set(x * 12);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.div
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}