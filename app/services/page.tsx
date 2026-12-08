import type { Metadata } from "next";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { services } from "@/content/services";
import { copy } from "@/content/copy";

export const metadata: Metadata = {
  title: copy.servicesIndex.title.replace(/[.]/g, ""),
  description: copy.servicesIndex.description,
  alternates: { canonical: "/services" },
};

export default function ServicesIndexPage() {
  return (
    <>
      <section className="page-hero services-index-hero">
        <div className="container page-hero__content">
          <span className="eyebrow">{copy.servicesIndex.eyebrow}</span>
          <SplitHeading className="page-hero__title">{copy.servicesIndex.title.replace(/[.]/g, "")}</SplitHeading>
          <p className="page-hero__intro">{copy.servicesIndex.description}</p>
        </div>
      </section>
      <section className="container services-index-list" aria-label={copy.navigation.services}>
        <div className="service-grid service-grid--featured">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </section>
    </>
  );
}
