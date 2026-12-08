import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { BreadcrumbList, FAQPage, Service as SchemaService, WithContext } from "schema-dts";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { site } from "@/content/site";
import { copy } from "@/content/copy";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { PressReveal } from "@/components/motion/PressReveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FAQAccordion } from "@/components/services/FAQAccordion";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { QuoteButton } from "@/components/shared/QuoteButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { TransitionLink } from "@/components/chrome/TransitionLink";
import type { Service as ServiceContent } from "@/content/types";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

function findService(slug: string): ServiceContent | undefined {
  return services.find((service) => service.slug === slug);
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};
  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seo.title} | ColorBenz Surat`,
      description: service.seo.description,
      type: "website",
      url: `https://colorbenz.com/services/${service.slug}`,
    },
  };
}

function relatedServices(service: ServiceContent): ServiceContent[] {
  return services
    .filter((item) => item.slug !== service.slug)
    .map((item) => ({
      item,
      relevance: item.industries.filter((industry) => service.industries.includes(industry)).length,
    }))
    .sort((left, right) => right.relevance - left.relevance || left.item.index.localeCompare(right.item.index))
    .slice(0, 2)
    .map(({ item }) => item);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const related = relatedServices(service);
  const serviceSchema: WithContext<SchemaService> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.seo.title,
    serviceType: service.title,
    description: service.seo.description,
    provider: { "@type": "Organization", name: site.name, url: "https://colorbenz.com" },
    areaServed: { "@type": "Country", name: "India" },
    url: `https://colorbenz.com/services/${service.slug}`,
  };
  const breadcrumbSchema: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: copy.servicePage.breadcrumbHome, item: "https://colorbenz.com" },
      { "@type": "ListItem", position: 2, name: copy.servicePage.breadcrumbServices, item: "https://colorbenz.com/services" },
      { "@type": "ListItem", position: 3, name: service.title, item: `https://colorbenz.com/services/${service.slug}` },
    ],
  };
  const faqSchema: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <section className="page-hero service-page-hero">
        <div className="container service-page-hero__grid">
          <div className="service-page-hero__copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <TransitionLink href="/">{copy.servicePage.breadcrumbHome}</TransitionLink><span aria-hidden="true">/</span>
              <TransitionLink href="/services">{copy.servicePage.breadcrumbServices}</TransitionLink><span aria-hidden="true">/</span>
              <span aria-current="page">{service.seo.h1}</span>
            </nav>
            <span className="mono page-hero__index">{service.index} / 06</span>
            <SplitHeading className="page-hero__title">{service.seo.h1}</SplitHeading>
            <p className="page-hero__intro">{service.intro}</p>
            <div className="page-hero__actions">
              <QuoteButton className="button button--dark" prefill={{ services: [service.slug] }}>
                {copy.servicePage.quote} {service.shortTitle}<span aria-hidden="true">↗</span>
              </QuoteButton>
              <a className="page-hero__call" href={`tel:${site.phoneE164}`}>{copy.servicePage.call}</a>
            </div>
          </div>
          <div className="service-page-hero__image" style={{ viewTransitionName: `service-${service.slug}` }}>
            <PressReveal>
              <Image src={service.image.src} alt={service.image.alt} fill unoptimized priority sizes="(max-width: 767px) 92vw, 42vw" />
            </PressReveal>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="capabilities">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy"><span className="eyebrow">{service.index} / 06 · {service.shortTitle}</span><h2>{copy.servicePage.capabilities}</h2></div>
            <p>{service.summary}</p>
          </div>
          <div className="service-capabilities">
            {service.capabilities.map((capability, index) => (
              <div className="capability-item" key={capability}><span className="mono">{String(index + 1).padStart(2, "0")}</span><p>{capability}</p></div>
            ))}
          </div>
        </div>
      </section>

      {service.gallery.length > 0 ? (
        <section className="section section--tint">
          <div className="container">
            <div className="section-head"><div className="section-head__copy"><span className="eyebrow">{copy.servicePage.imageLabel}</span><h2>{copy.servicePage.gallery}</h2></div></div>
            <div className="service-grid">{service.gallery.map((image) => <PressReveal key={image.src}><Image src={image.src} alt={image.alt} fill unoptimized sizes="50vw" /></PressReveal>)}</div>
          </div>
        </section>
      ) : null}

      {service.specs.length > 0 ? (
        <section className="section section--tint">
          <div className="container">
            <div className="section-head"><div className="section-head__copy"><span className="eyebrow">{service.shortTitle}</span><h2>{copy.servicePage.specs}</h2></div></div>
            <table className="spec-table"><tbody>{service.specs.map((spec) => <tr key={spec.label}><th scope="row">{spec.label}</th><td>{spec.value}</td></tr>)}</tbody></table>
          </div>
        </section>
      ) : null}

      <section className="section section--paper" id="process">
        <div className="container">
          <div className="section-head"><div className="section-head__copy"><span className="eyebrow">{service.shortTitle}</span><h2>{copy.servicePage.process}</h2></div><p>{copy.servicePage.processIntro}</p></div>
          <ProcessSteps steps={service.process} numbered />
        </div>
      </section>

      <section className="section section--tint" id="who-its-for">
        <div className="container">
          <div className="section-head"><div className="section-head__copy"><span className="eyebrow">{service.shortTitle}</span><h2>{copy.servicePage.industries}</h2></div></div>
          <div className="service-industries">
            {service.industries.map((slug) => {
              const industry = industries.find((item) => item.slug === slug);
              return industry ? <TransitionLink className="industry-chip" key={industry.slug} href={`/industries#${industry.slug}`}>{industry.title}<span aria-hidden="true">↗</span></TransitionLink> : null;
            })}
          </div>
        </div>
      </section>

      <section className="section section--paper" id="faqs">
        <div className="container service-faq-layout">
          <div className="section-head"><div className="section-head__copy"><span className="eyebrow">{service.shortTitle}</span><h2>{copy.servicePage.faq}</h2></div></div>
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section section--tint">
          <div className="container">
            <div className="section-head"><div className="section-head__copy"><span className="eyebrow">{service.shortTitle}</span><h2>{copy.servicePage.related}</h2></div></div>
            <div className="related-grid">{related.map((item) => <ServiceCard key={item.slug} service={item} variant="compact" />)}</div>
          </div>
        </section>
      ) : null}

      <section className="section section--paper">
        <div className="container service-quote-cta">
          <div><span className="eyebrow">{service.index} / 06 · {service.shortTitle}</span><h2>{copy.servicePage.quoteBandTitle}</h2><p>{copy.servicePage.quoteBandBody}</p></div>
          <QuoteButton className="button" prefill={{ services: [service.slug] }}>{copy.servicePage.quote} {service.shortTitle}<span aria-hidden="true">↗</span></QuoteButton>
        </div>
      </section>
    </>
  );
}
