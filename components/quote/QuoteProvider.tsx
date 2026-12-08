"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { QuotePrefill } from "@/content/types";

interface QuoteContextValue {
  isOpen: boolean;
  prefill: QuotePrefill;
  openQuote: (prefill?: QuotePrefill) => void;
  closeQuote: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<QuotePrefill>({});
  const openQuote = useCallback((nextPrefill: QuotePrefill = {}) => {
    setPrefill(nextPrefill);
    setIsOpen(true);
  }, []);
  const closeQuote = useCallback(() => setIsOpen(false), []);
  const value = useMemo(
    () => ({ isOpen, prefill, openQuote, closeQuote }),
    [isOpen, prefill, openQuote, closeQuote],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote(): QuoteContextValue {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("useQuote must be used inside QuoteProvider.");
  return value;
}
