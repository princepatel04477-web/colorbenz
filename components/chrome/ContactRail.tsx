"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { copy } from "@/content/copy";
import { useQuote } from "@/components/quote/QuoteProvider";

export function ContactRail() {
  const { openQuote } = useQuote();
  const [footerVisible, setFooterVisible] = useState(false);
  const [pastScrollThreshold, setPastScrollThreshold] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("#site-footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(Boolean(entry?.isIntersecting)), { threshold: 0.02 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setPastScrollThreshold(window.scrollY > 600);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const whatsappUrl = site.whatsappE164
    ? `https://wa.me/${site.whatsappE164.replace("+", "")}?text=${encodeURIComponent(copy.quote.whatsappPrefill)}`
    : null;

  const showWhatsapp = pastScrollThreshold && !footerVisible;

  return (
    <>
      <div
        className={`contact-rail ${footerVisible ? "contact-rail--hidden" : ""}`}
        aria-hidden={footerVisible}
        inert={footerVisible}
      >
        <a href={`tel:${site.phoneE164}`} aria-label={copy.shared.call}><span aria-hidden="true">☎</span><span>{copy.shared.callShort}</span></a>
        {whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={copy.contact.whatsapp}><span aria-hidden="true">↗</span><span>{copy.contact.whatsapp}</span></a> : null}
        <button type="button" onClick={() => openQuote()} aria-label={copy.shared.getQuote}><span aria-hidden="true">＋</span><span>{copy.shared.getQuoteShort}</span></button>
      </div>
      {whatsappUrl ? (
        <a
          className={`whatsapp-float ${showWhatsapp ? "is-visible" : ""}`}
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={copy.contact.whatsapp}
          aria-hidden={!showWhatsapp}
          tabIndex={showWhatsapp ? undefined : -1}
        >
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </>
  );
}
