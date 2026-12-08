import Image from "next/image";
import type { Metadata } from "next";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { copy } from "@/content/copy";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { PressReveal } from "@/components/motion/PressReveal";
import { QuoteButton } from "@/components/shared/QuoteButton";
import { TransitionLink } from "@/components/chrome/TransitionLink";

export const metadata: Metadata = {
  title: "Industries",
  description: copy.industriesPage.description,
  alternates: { canonical: "/industries" },
};

const imageByIndustry = {
  education: "uniforms",
  corporate: "id-cards",
  manufacturing: "printing",
  hospitality: "quilts-cushions",
} as const;

export default function IndustriesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero__content">
          <span className="eyebrow">{copy.industriesPage.eyebrow}</span>
          <SplitHeading className="page-hero__title">{copy.industriesPage.title}</SplitHeading>
          <p className="page-hero__intro">{copy.industriesPage.description}</p>
        </div>
      </section>
      <div className="container industry-page-list">
        {industries.map((industry, index) => {
          const service = services.find((item) => item.slug === imageByIndustry[industry.slug]);
          return (
            <section className="industry-block" id={industry.slug} key={industry.slug}>
              <div className="industry-block__visual">
                {service ? <PressReveal><Image src={service.image.src} alt={service.image.alt} fill unoptimized sizes="(max-width: 767px) 92vw, 48vw" /></PressReveal> : null}
              </div>
              <div className="industry-block__copy">
                <span className="mono">{String(index + 1).padStart(2, "0")} / 04 · {copy.industriesPage.indexLabel}</span>
                <h2>{industry.title}</h2>
                <p>{industry.summary}</p>
                <span className="eyebrow">{copy.industriesPage.products}</span>
                <div className="industry-products">
                  {industry.serviceSlugs.map((slug) => {
                    const item = services.find((candidate) => candidate.slug === slug);
                    return item ? <TransitionLink href={`/services/${item.slug}`} key={item.slug}>{item.shortTitle}<span aria-hidden="true"> ↗</span></TransitionLink> : null;
                  })}
                </div>
                <QuoteButton className="button button--dark" prefill={{ services: industry.serviceSlugs }}>
                  {copy.industriesPage.quote}<span aria-hidden="true">↗</span>
                </QuoteButton>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
