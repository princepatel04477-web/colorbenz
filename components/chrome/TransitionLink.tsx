"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

interface TransitionLinkProps extends ComponentProps<typeof Link> {
  children: React.ReactNode;
}

export function TransitionLink({ href, onClick, children, ...props }: TransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();
  const target = typeof href === "string" ? href : href.pathname ?? "/";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (target.startsWith("#") || target.startsWith("tel:") || target.startsWith("mailto:") || target.startsWith("https:")) return;

    const destination = new URL(target, window.location.href);
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === pathname && destination.hash) return;
    if (destination.pathname === pathname && !destination.hash && destination.search === window.location.search) return;

    event.preventDefault();
    const hrefPath = `${destination.pathname}${destination.search}${destination.hash}`;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(hrefPath);
      return;
    }
    if (destination.pathname.startsWith("/services/") && typeof document.startViewTransition === "function") {
      document.startViewTransition(() => router.push(hrefPath));
      return;
    }
    window.dispatchEvent(new Event("colorbenz:route-start"));
    window.setTimeout(() => {
      router.push(`${destination.pathname}${destination.search}${destination.hash}`);
    }, 360);
  }

  return <Link href={href} onClick={handleClick} {...props}>{children}</Link>;
}
