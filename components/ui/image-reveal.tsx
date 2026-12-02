"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function ImageReveal({
  children,
  className,
  direction = "down",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  direction?: "down" | "up";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const hidden = direction === "down" ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: hidden }}
      whileInView={reduce ? undefined : { clipPath: "inset(0 0 0 0)" }}
      viewport={{ once: true, margin: "-6% 0px" }}
      transition={{ duration: 1.15, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
