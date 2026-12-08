"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { copy } from "@/content/copy";
import type { SiteData } from "@/content/types";

export function TestimonialCarousel({ testimonials }: { testimonials: SiteData["testimonials"] }) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  if (!current || testimonials.length === 0) return null;

  function move(direction: -1 | 1) {
    setIndex((currentIndex) => (currentIndex + direction + testimonials.length) % testimonials.length);
  }

  return (
    <div className="testimonial">
      <span className="testimonial__quote-mark" aria-hidden="true">“</span>
      <AnimatePresence mode="wait">
        <motion.div key={current.quote} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3 }}>
          <blockquote>“{current.quote}”</blockquote>
          <div className="testimonial__byline"><strong>{current.name}</strong><span>{current.role} · {current.org}</span></div>
        </motion.div>
      </AnimatePresence>
      <div className="testimonial__controls">
        <button className="icon-button" type="button" aria-label={copy.home.testimonials.previous} onClick={() => move(-1)}>←</button>
        <button className="icon-button" type="button" aria-label={copy.home.testimonials.next} onClick={() => move(1)}>→</button>
      </div>
    </div>
  );
}
