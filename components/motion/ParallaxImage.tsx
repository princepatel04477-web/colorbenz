"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP, gsap } from "@/lib/motion/gsap";

export function ParallaxImage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = frameRef.current;
      const image = imageRef.current;
      if (!frame || !image) return;
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          image,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => media.revert();
    },
    { scope: frameRef },
  );

  return (
    <div ref={frameRef} className={className}>
      <div ref={imageRef} className="parallax-image__inner">
        {children}
      </div>
    </div>
  );
}
