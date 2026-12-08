import type { Metadata } from "next";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { site } from "@/content/site";
import { copy } from "@/content/copy";

export const metadata: Metadata = {
  title: "Contact ColorBenz",
  description: copy.contact.intro,
  alternates: { canonical: "/contact" },
};

const addressLines = [
  site.address.line1,
  site.address.line2,
  `${site.address.city}, ${site.address.state}${site.address.postalCode ? ` ${site.address.postalCode}` : ""}`,
];

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__content">
          <span className="eyebrow">{copy.contact.eyebrow}</span>
          <SplitHeading className="page-hero__title">{copy.contact.title}</SplitHeading>
          <p className="page-hero__intro">{copy.contact.intro}</p>
        </div>
      </section>
      <section className="section section--paper">
        <div className="container contact-layout">
          <dl className="contact-details">
            <div className="contact-detail"><dt>{copy.contact.address}</dt><dd>{addressLines.map((line) => <span key={line}>{line}<br /></span>)}</dd></div>
            <div className="contact-detail"><dt>{copy.contact.phone}</dt><dd><a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></dd></div>
            <div className="contact-detail"><dt>{copy.contact.email}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            {site.whatsappE164 ? <div className="contact-detail"><dt>{copy.contact.whatsapp}</dt><dd><a href={`https://wa.me/${site.whatsappE164.replace("+", "")}?text=${encodeURIComponent(copy.quote.whatsappPrefill)}`} target="_blank" rel="noreferrer">{site.phoneDisplay}</a></dd></div> : null}
            {site.hours ? <div className="contact-detail"><dt>{copy.contact.hours}</dt><dd>{site.hours}</dd></div> : null}
            {site.gstin ? <div className="contact-detail"><dt>{copy.contact.gstin}</dt><dd>{site.gstin}</dd></div> : null}
          </dl>
          <div className="contact-form-panel">
            <h2>{copy.quote.title}</h2>
            <QuoteForm />
          </div>
        </div>
        <div className="container map-section">
          <div>
            <span className="eyebrow">{site.address.city} · {site.address.state}</span>
            <h2>{copy.contact.mapTitle}</h2>
            <p>{copy.contact.mapDescription}</p>
            <a className="text-link" href="https://maps.google.com/?q=Belgium+Tower+Ring+Road+Surat" target="_blank" rel="noreferrer">{copy.footer.map}<span aria-hidden="true">↗</span></a>
          </div>
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
