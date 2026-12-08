"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { copy } from "@/content/copy";

export function FAQAccordion({ items }: { items: Array<{ q: string; a: string }> }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        return (
          <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-label={`${isOpen ? copy.servicePage.faqCollapse : copy.servicePage.faqExpand}: ${item.q}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="faq-item__number mono">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.q}</span>
                <span className="faq-item__toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            <motion.div
              id={panelId}
              className="faq-item__answer"
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <p>{item.a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
