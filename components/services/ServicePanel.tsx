import Image from "next/image";
import { PressReveal } from "@/components/motion/PressReveal";
import { TransitionLink } from "@/components/chrome/TransitionLink";
import { services as allServices } from "@/content/services";
import { copy } from "@/content/copy";
import type { Service } from "@/content/types";

export function ServicePanel({ service }: { service: Service }) {
  const capabilities = service.capabilities.slice(0, 3);
  return (
    <article className="service-panel">
      <div className="service-panel__copy">
        <div className="service-panel__progress">
          <span className="mono">{service.index} / 06</span>
          <span className="service-panel__progress-bar" aria-hidden="true"><span style={{ width: `${(Number(service.index) / allServices.length) * 100}%` }} /></span>
        </div>
        <span className="mono service-panel__index">{copy.home.services.productLine} {service.index}</span>
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <ul className="service-panel__capabilities">
          {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
        </ul>
        <TransitionLink className="text-link" href={`/services/${service.slug}`}>{copy.home.services.exploreFor} {service.shortTitle}<span aria-hidden="true">↗</span></TransitionLink>
      </div>
      <TransitionLink className="service-panel__image" href={`/services/${service.slug}`} aria-label={`Explore ${service.shortTitle}`}>
        <span className="service-panel__meta mono">{service.index} / 06 · {copy.home.services.productStudy}</span>
        <PressReveal>
          <Image src={service.image.src} alt={service.image.alt} fill unoptimized sizes="(max-width: 1024px) 90vw, 46vw" style={{ viewTransitionName: `service-${service.slug}` }} />
        </PressReveal>
      </TransitionLink>
    </article>
  );
}
