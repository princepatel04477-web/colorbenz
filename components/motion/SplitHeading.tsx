"use client";

import { motion } from "motion/react";
import type { HTMLAttributes, ReactNode } from "react";
import { durations, eases, stagger } from "@/lib/motion/tokens";

interface SplitHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: string;
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
}

export function SplitHeading({
  children,
  as = "h1",
  className,
  delay = 0,
  ...props
}: SplitHeadingProps) {
  const Tag = as;
  const words = children.split(" ");
  const animatedWords: ReactNode[] = words.map((word, index) => (
    <motion.span
      className="split-heading__word"
      key={`${word}-${index}`}
      initial={false}
      animate={{ y: 0 }}
      transition={{
        duration: durations.slow,
        delay: delay + index * stagger * 0.45,
        ease: eases.out,
      }}
    >
      {word}
    </motion.span>
  ));

  return (
    <Tag aria-label={children} className={className} {...props}>
      <span className="split-heading__visual" aria-hidden="true">
        {animatedWords}
      </span>
    </Tag>
  );
}
