"use client";

import { useQuote } from "@/components/quote/QuoteProvider";
import type { QuotePrefill } from "@/content/types";

export function QuoteButton({
  children,
  prefill,
  className = "button button--dark",
}: {
  children: React.ReactNode;
  prefill?: QuotePrefill;
  className?: string;
}) {
  const { openQuote } = useQuote();
  return (
    <button className={className} type="button" onClick={() => openQuote(prefill)}>
      {children}
    </button>
  );
}
