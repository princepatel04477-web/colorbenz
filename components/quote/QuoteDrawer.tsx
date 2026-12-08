"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { copy } from "@/content/copy";
import { useLenis } from "@/components/providers/SmoothScroll";
import { useQuote } from "@/components/quote/QuoteProvider";
import { QuoteForm } from "@/components/quote/QuoteForm";

export function QuoteDrawer() {
  const { isOpen, prefill, closeQuote } = useQuote();
  const dialogRef = useRef<HTMLElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (!isOpen) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lenis?.stop();
    document.body.classList.add("drawer-open");
    requestAnimationFrame(() => {
      const first = dialogRef.current?.querySelector<HTMLElement>("button, input, select, textarea, a[href]");
      first?.focus();
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeQuote();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(
        "button:not([disabled]), input:not([disabled]):not([tabindex='-1']), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])",
      ));
      const first = items[0];
      const last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("drawer-open");
      lenis?.start();
      if (previousFocus.current?.isConnected) previousFocus.current.focus();
    };
  }, [isOpen, closeQuote, lenis]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div className="quote-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onMouseDown={(event) => { if (event.target === event.currentTarget) closeQuote(); }}>
          <motion.aside
            ref={dialogRef}
            className="quote-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="quote-drawer__header">
              <div>
                <span className="eyebrow">{copy.quote.eyebrow}</span>
                <h2 id="quote-drawer-title">{copy.quote.title}</h2>
              </div>
              <button type="button" className="icon-button quote-drawer__close" aria-label={copy.quote.close} onClick={closeQuote}>
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <QuoteForm key={`${prefill.services?.join(",") ?? ""}-${prefill.name ?? ""}-${prefill.phone ?? ""}`} prefill={prefill} />
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
