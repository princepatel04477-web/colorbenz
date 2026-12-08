"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { durations, eases } from "@/lib/motion/tokens";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: durations.base, delay, ease: eases.out }}
    >
      {children}
    </motion.div>
  );
}
