"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { useRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tilt({
  children,
  className,
  innerClassName,
  max = 5,
  ...props
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  max?: number;
} & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 24, mass: 0.6 });
  const ry = useSpring(0, { stiffness: 180, damping: 24, mass: 0.6 });
  const scale = useSpring(1, { stiffness: 200, damping: 24 });

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * max * 2);
    rx.set(-py * max * 2);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
    scale.set(1);
  };

  return (
    <div
      ref={ref}
      className={cn("tilt-wrap", className)}
      onMouseMove={onMove}
      onMouseEnter={() => scale.set(1.005)}
      onMouseLeave={reset}
      style={{ perspective: 1100 }}
      {...props}
    >
      <motion.div
        className={cn("tilt-inner", innerClassName)}
        style={{ rotateX: rx, rotateY: ry, scale }}
      >
        {children}
      </motion.div>
    </div>
  );
}
