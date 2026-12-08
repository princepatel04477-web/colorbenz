"use client";

import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { copy } from "@/content/copy";
import { useQuote } from "@/components/quote/QuoteProvider";
import { TransitionLink } from "@/components/chrome/TransitionLink";
import { RegistrationMark } from "@/components/motion/RegistrationMark";
import { Marquee } from "@/components/motion/Marquee";

function addressLines(): string[] {
  return [site.address.line1, site.address.line2, `${site.address.city}, ${site.address.state}${site.address.postalCode ? ` ${site.address.postalCode}` : ""}`];
}

export function Footer() {
  const { openQuote } = useQuote();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-flow">
        <Marquee className="marquee--footer" label={copy.footer.flowLabel}>
          {copy.footer.flowSteps.map((step) => (
            <span className="marquee__item marquee__item--flow" key={step}>
              {step}<RegistrationMark />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="container footer-cta">
        <RegistrationMark className="footer-cta__mark" />
        <div className="footer-cta__copy">
          <span className="eyebrow">{copy.footer.eyebrow}</span>
          <h2>{copy.footer.headline}</h2>
        </div>
        <div className="footer-cta__actions">
          <button className="button button--outline-light" type="button" onClick={() => openQuote()}>{copy.footer.quote}<span aria-hidden="true">↗</span></button>
          <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>

      <div className="container footer-columns">
        <div className="footer-column footer-column--brand">
          <TransitionLink className="footer-brand" href="/" aria-label={site.name}>
            <span className="brand-symbol" aria-hidden="true"><span /><span /><span /><span /></span>
            <span>{site.name}</span>
          </TransitionLink>
          <p>{site.tagline}</p>
        </div>
        <div className="footer-column">
          <h3>{copy.footer.servicesHeading}</h3>
          {services.map((service) => <TransitionLink key={service.slug} href={`/services/${service.slug}`}>{service.shortTitle}</TransitionLink>)}
          <TransitionLink className="footer-column__all" href="/services">{copy.home.services.all}<span aria-hidden="true">↗</span></TransitionLink>
        </div>
        <div className="footer-column">
          <h3>{copy.footer.industriesHeading}</h3>
          {industries.map((industry) => <TransitionLink key={industry.slug} href={`/industries#${industry.slug}`}>{industry.title}</TransitionLink>)}
        </div>
        <div className="footer-column">
          <h3>{copy.footer.companyHeading}</h3>
          <TransitionLink href="/about">{copy.footer.about}</TransitionLink>
          <TransitionLink href="/contact">{copy.footer.contact}</TransitionLink>
        </div>
        <div className="footer-column footer-column--visit">
          <h3>{copy.footer.visitHeading}</h3>
          {addressLines().map((line) => <span key={line}>{line}</span>)}
          {site.hours ? <span>{site.hours}</span> : null}
          {site.gstin ? <span>GSTIN · {site.gstin}</span> : null}
          <a className="footer-map-link" href="https://maps.google.com/?q=Belgium+Tower+Ring+Road+Surat" target="_blank" rel="noreferrer">{copy.footer.map}<span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {site.name}. {copy.footer.copyright}</span>
        <div className="footer-socials">
          {site.socials.map((social) => <a key={social.platform} href={social.url} target="_blank" rel="noreferrer">{social.platform}<span aria-hidden="true">↗</span></a>)}
        </div>
        <span className="footer-location">{copy.footer.location}</span>
      </div>
    </footer>
  );
}
