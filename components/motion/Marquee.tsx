"use client";

import { useState, type ReactNode } from "react";
import { copy } from "@/content/copy";

export function Marquee({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label: string;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`marquee ${className ?? ""}`} role="group" aria-label={label}>
      <div className={`marquee__track ${paused ? "marquee__track--paused" : ""}`}>
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true">{children}</div>
      </div>
      <button
        className="marquee__toggle"
        type="button"
        aria-label={paused ? copy.shared.resumeMovement : copy.shared.pauseMovement}
        aria-pressed={paused}
        onClick={() => setPaused((current) => !current)}
      >
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M6 3.5v13l10-6.5-10-6.5Z" /> : <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />}
        </svg>
      </button>
    </div>
  );
}
