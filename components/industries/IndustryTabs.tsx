"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { copy } from "@/content/copy";
import { useQuote } from "@/components/quote/QuoteProvider";
import { TransitionLink } from "@/components/chrome/TransitionLink";
import type { Industry } from "@/content/types";

export function IndustryTabs() {
  const initial = industries[0]?.slug ?? "education";
  const [activeSlug, setActiveSlug] = useState(initial);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { openQuote } = useQuote();
  const active = industries.find((industry) => industry.slug === activeSlug) ?? industries[0];
  if (!active) return null;

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % industries.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + industries.length) % industries.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = industries.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextIndustry = industries[nextIndex];
    if (!nextIndustry) return;
    setActiveSlug(nextIndustry.slug);
    tabRefs.current[nextIndex]?.focus();
  }

  function requestFor(industry: Industry) {
    openQuote({ services: industry.serviceSlugs });
  }

  return (
    <div className="industry-tabs">
      <div className="industry-tabs__nav" role="tablist" aria-label={copy.home.industries.title}>
        {industries.map((industry, index) => (
          <button
            ref={(node) => { tabRefs.current[index] = node; }}
            id={`tab-${industry.slug}`}
            key={industry.slug}
            role="tab"
            type="button"
            aria-selected={active.slug === industry.slug}
            aria-controls={active.slug === industry.slug ? `panel-${industry.slug}` : undefined}
            tabIndex={active.slug === industry.slug ? 0 : -1}
            onClick={() => setActiveSlug(industry.slug)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {industry.title}
            {active.slug === industry.slug ? <motion.span className="industry-tabs__indicator" layoutId="industry-tab-indicator" /> : null}
          </button>
        ))}
      </div>
      <div className="industry-tabs__body">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.slug}
            id={`panel-${active.slug}`}
            className="industry-tabs__panel"
            role="tabpanel"
            aria-labelledby={`tab-${active.slug}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="industry-tabs__description">
              <span className="mono">{String(industries.indexOf(active) + 1).padStart(2, "0")} / 04</span>
              <h3>{active.title}</h3>
              <p>{active.summary}</p>
              <button className="text-link" type="button" onClick={() => requestFor(active)}>{copy.home.industries.explore}<span aria-hidden="true">↗</span></button>
            </div>
            <div className="industry-tabs__products">
              <span className="eyebrow">{copy.home.industries.productsInScope}</span>
              {active.serviceSlugs.map((slug) => {
                const service = services.find((item) => item.slug === slug);
                return service ? (
                  <TransitionLink className="industry-service-link" href={`/services/${service.slug}`} key={service.slug}>
                    <span className="mono">{service.index}</span><span>{service.shortTitle}</span><span aria-hidden="true">↗</span>
                  </TransitionLink>
                ) : null;
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
