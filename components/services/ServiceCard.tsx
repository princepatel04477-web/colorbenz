import Image from "next/image";
import { PressReveal } from "@/components/motion/PressReveal";
import { TransitionLink } from "@/components/chrome/TransitionLink";
import { copy } from "@/content/copy";
import type { Service } from "@/content/types";

export function ServiceCard({
  service,
  variant = "standard",
}: {
  service: Service;
  variant?: "standard" | "compact";
}) {
  return (
    <article className={`service-card service-card--${variant}`}>
      <TransitionLink className="service-card__visual" href={`/services/${service.slug}`} aria-label={`${copy.shared.openService}: ${service.shortTitle}`}>
        <PressReveal className="service-card__reveal" >
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            unoptimized
            sizes="(max-width: 720px) 88vw, (max-width: 1080px) 48vw, 32vw"
            style={{ viewTransitionName: `service-${service.slug}` }}
          />
        </PressReveal>
        <span className="service-card__open" aria-hidden="true">↗</span>
      </TransitionLink>
      <div className="service-card__info">
        <span className="mono service-card__index">{service.index} / 06</span>
        <div>
          <h3><TransitionLink href={`/services/${service.slug}`}>{service.title}</TransitionLink></h3>
          <p>{service.summary}</p>
        </div>
        <TransitionLink className="service-card__link" href={`/services/${service.slug}`} aria-label={`${copy.servicesIndex.link}: ${service.shortTitle}`}>
          {copy.servicesIndex.link}<span aria-hidden="true">↗</span>
        </TransitionLink>
      </div>
    </article>
  );
}
