"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export function PageCurtain() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const [state, setState] = useState<"idle" | "covering" | "uncovering">("idle");
  const [showProgress, setShowProgress] = useState(false);

  useEffect(() => {
    function begin() {
      setShowProgress(false);
      setState("covering");
    }
    function reset() {
      setState("idle");
      setShowProgress(false);
    }
    window.addEventListener("colorbenz:route-start", begin);
    window.addEventListener("popstate", reset);
    return () => {
      window.removeEventListener("colorbenz:route-start", begin);
      window.removeEventListener("popstate", reset);
    };
  }, []);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      setState((current) => current === "covering" ? "uncovering" : "idle");
      setShowProgress(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (state !== "covering") return;
    const progress = window.setTimeout(() => setShowProgress(true), 1200);
    const fallback = window.setTimeout(() => {
      setState("idle");
      setShowProgress(false);
    }, 7000);
    return () => {
      window.clearTimeout(progress);
      window.clearTimeout(fallback);
    };
  }, [state]);

  useEffect(() => {
    if (state !== "uncovering") return;
    const timeout = window.setTimeout(() => setState("idle"), 700);
    return () => window.clearTimeout(timeout);
  }, [state]);

  if (state === "idle") return null;
  return (
    <div className={`page-curtain page-curtain--${state}`} aria-hidden="true">
      <span className="page-curtain__wordmark">{site.name}</span>
      {showProgress ? <span className="page-curtain__progress" /> : null}
    </div>
  );
}
