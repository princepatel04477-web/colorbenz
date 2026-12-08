"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { copy } from "@/content/copy";
import { Magnetic } from "@/components/motion/Magnetic";
import { useQuote } from "@/components/quote/QuoteProvider";
import { useLenis } from "@/components/providers/SmoothScroll";
import { TransitionLink } from "@/components/chrome/TransitionLink";

export function Header() {
  const pathname = usePathname();
  const { openQuote } = useQuote();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeService, setActiveService] = useState(services[0]?.slug ?? "printing");
  const serviceButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const isHome = pathname === "/";
  const activeServiceData = services.find((item) => item.slug === activeService) ?? services[0];

  useEffect(() => {
    let previousY = window.scrollY;
    const update = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);
      if (servicesOpen || mobileOpen || currentY < 100) {
        setHidden(false);
      } else if (currentY - previousY > 8) {
        setHidden(true);
      } else if (previousY - currentY > 4) {
        setHidden(false);
      }
      previousY = currentY;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [servicesOpen, mobileOpen]);

  useEffect(() => {
    if (!servicesOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        serviceButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const menuTrigger = mobileButtonRef.current;
    lenis?.stop();
    document.body.classList.add("menu-open");
    requestAnimationFrame(() => mobileNavRef.current?.querySelector<HTMLElement>("a, button")?.focus());

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        mobileButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !mobileNavRef.current) return;
      const elements = Array.from(mobileNavRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      const first = elements[0];
      const last = elements.at(-1);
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
      document.body.classList.remove("menu-open");
      lenis?.start();
      if (menuTrigger?.isConnected) menuTrigger.focus();
    };
  }, [mobileOpen, lenis]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setServicesOpen(false);
      setMobileOpen(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  function closeMobile(event: MouseEvent<HTMLAnchorElement>) {
    if (event.currentTarget.href.startsWith("tel:") || event.currentTarget.href.startsWith("mailto:")) return;
    setMobileOpen(false);
  }

  const headerClass = `site-header ${isHome ? "site-header--home" : ""} ${isHome && !scrolled && !servicesOpen && !mobileOpen ? "is-top" : ""} ${scrolled || servicesOpen ? "is-scrolled" : ""} ${servicesOpen ? "is-menu-open" : ""} ${hidden && !servicesOpen && !mobileOpen ? "is-hidden" : ""}`;

  return (
    <>
      <header className={headerClass} onFocusCapture={() => setHidden(false)}>
        <div className="container site-header__inner">
          <TransitionLink className="brand" href="/" aria-label={site.name}>
            <Image src="/images/logo.svg" alt="" width={184} height={32} unoptimized priority />
          </TransitionLink>
          <nav className="desktop-nav" aria-label={copy.navigation.menuLabel}>
            <button
              ref={serviceButtonRef}
              type="button"
              className={`nav-link nav-link--button ${servicesOpen ? "is-active" : ""}`}
              aria-expanded={servicesOpen}
              aria-controls="services-mega-panel"
              onClick={() => setServicesOpen((open) => !open)}
              onMouseEnter={() => setActiveService(services[0]?.slug ?? "printing")}
            >
              {copy.navigation.services}<span className="nav-chevron" aria-hidden="true">⌄</span>
            </button>
            <TransitionLink className="nav-link" href="/industries" onClick={() => setServicesOpen(false)}>{copy.navigation.industries}</TransitionLink>
            <TransitionLink className="nav-link" href="/about" onClick={() => setServicesOpen(false)}>{copy.navigation.about}</TransitionLink>
            <TransitionLink className="nav-link" href="/contact" onClick={() => setServicesOpen(false)}>{copy.navigation.contact}</TransitionLink>
          </nav>
          <div className="site-header__actions">
            <a className="header-phone" href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>
            <Magnetic className="magnetic-wrap">
              <button className="button button--header" type="button" onClick={() => openQuote()}>{copy.navigation.quote}<span aria-hidden="true">↗</span></button>
            </Magnetic>
          </div>
          <button
            ref={mobileButtonRef}
            type="button"
            className={`menu-toggle ${mobileOpen ? "is-open" : ""}`}
            aria-label={mobileOpen ? copy.navigation.menuClose : copy.navigation.menuOpen}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span /><span />
          </button>
        </div>

        <AnimatePresence>
          {servicesOpen ? (
            <motion.div
              id="services-mega-panel"
              className="mega-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label={copy.navigation.services}
              role="region"
            >
              <div className="container mega-panel__inner">
                <div className="mega-panel__list">
                  {services.map((service) => (
                    <TransitionLink
                      key={service.slug}
                      className={`mega-service ${activeService === service.slug ? "is-active" : ""}`}
                      href={`/services/${service.slug}`}
                      onMouseEnter={() => setActiveService(service.slug)}
                      onFocus={() => setActiveService(service.slug)}
                      onClick={() => setServicesOpen(false)}
                    >
                      <span className="mono">{service.index}</span>
                      <span className="mega-service__text"><strong>{service.shortTitle}</strong><small>{service.summary}</small></span>
                      <span aria-hidden="true">↗</span>
                    </TransitionLink>
                  ))}
                  <TransitionLink className="mega-panel__all" href="/services" onClick={() => setServicesOpen(false)}>{copy.servicesIndex.title}<span aria-hidden="true">↗</span></TransitionLink>
                </div>
                {activeServiceData ? (
                  <div className="mega-panel__feature">
                    <Image src={activeServiceData.image.src} alt={activeServiceData.image.alt} fill unoptimized sizes="(max-width: 1024px) 0px, 28vw" />
                    <div className="mega-panel__feature-label"><span className="mono">{activeServiceData.index} / 06</span><strong>{activeServiceData.shortTitle}</strong></div>
                  </div>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <nav ref={mobileNavRef} id="mobile-navigation" className="mobile-menu__nav" aria-label={copy.navigation.menuLabel}>
              <span className="eyebrow">{site.name}</span>
              <TransitionLink href="/services" onClick={closeMobile}>{copy.navigation.services}<span aria-hidden="true">↗</span></TransitionLink>
              {industries.map((industry) => <TransitionLink key={industry.slug} href={`/industries#${industry.slug}`} onClick={closeMobile}>{industry.title}<span aria-hidden="true">↗</span></TransitionLink>)}
              <TransitionLink href="/about" onClick={closeMobile}>{copy.navigation.about}<span aria-hidden="true">↗</span></TransitionLink>
              <TransitionLink href="/contact" onClick={closeMobile}>{copy.navigation.contact}<span aria-hidden="true">↗</span></TransitionLink>
              <div className="mobile-menu__contact">
                <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                {site.whatsappE164 ? <a href={`https://wa.me/${site.whatsappE164.replace("+", "")}?text=${encodeURIComponent(copy.quote.whatsappPrefill)}`} target="_blank" rel="noreferrer">{copy.contact.whatsapp}</a> : null}
                <button className="button button--paper" type="button" onClick={() => { setMobileOpen(false); openQuote(); }}>{copy.navigation.quote}<span aria-hidden="true">↗</span></button>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
