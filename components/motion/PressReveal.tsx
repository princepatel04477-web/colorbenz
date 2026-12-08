"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, createDrawable, stagger, type JSAnimation } from "animejs";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

export function PressReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const marksRef = useRef<SVGSVGElement>(null);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (reduced) return;
    let markAnimation: JSAnimation | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setReady(true);
          requestAnimationFrame(() => setRevealed(true));
          const paths = marksRef.current?.querySelectorAll("path");
          if (paths?.length) {
            markAnimation = animate(createDrawable(Array.from(paths), 0, 0), {
              draw: "0 1",
              duration: 500,
              delay: stagger(50),
              ease: "out(3)",
            });
          }
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      markAnimation?.revert();
    };
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`press-reveal ${ready ? "press-reveal--ready" : ""} ${revealed ? "press-reveal--revealed" : ""} ${reduced ? "press-reveal--reduced" : ""} ${className ?? ""}`}
    >
      <div className="press-reveal__media">{children}</div>
      <span className="press-reveal__sweep" aria-hidden="true" />
      <svg ref={marksRef} className="press-reveal__marks" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M1 15V1h14M85 1h14v14M1 85v14h14M85 99h14V85" />
      </svg>
    </div>
  );
}
