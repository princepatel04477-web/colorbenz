import Image from "next/image";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { RegistrationMark } from "@/components/motion/RegistrationMark";
import { CountUp } from "@/components/motion/CountUp";
import { HorizontalPin } from "@/components/motion/HorizontalPin";
import { IndustryTabs } from "@/components/industries/IndustryTabs";
import { ServicePanel } from "@/components/services/ServicePanel";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { QuoteButton } from "@/components/shared/QuoteButton";
import { QuoteBand } from "@/components/quote/QuoteBand";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";
import { TransitionLink } from "@/components/chrome/TransitionLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/seo/schema";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { copy } from "@/content/copy";

const heroVisuals = [
  { slug: "uniforms", captionClass: "one" },
  { slug: "id-cards", captionClass: "two" },
  { slug: "school-shoes", captionClass: "three" },
] as const;

export default function HomePage() {
  const process = services[0]?.process ?? [];
  return (
    <>
      <JsonLd data={websiteSchema} />
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <span className="eyebrow home-hero__eyebrow">
              {copy.home.hero.eyebrow}{site.foundedYear ? ` · SINCE ${site.foundedYear}` : ""}
            </span>
            <SplitHeading className="home-hero__title" delay={0.05}>{copy.home.hero.title}</SplitHeading>
            <p className="body-lg home-hero__description">{copy.home.hero.description}</p>
            <div className="home-hero__actions">
              <QuoteButton className="button button--paper">{copy.home.hero.quote}<span aria-hidden="true">↗</span></QuoteButton>
              <a className="home-hero__call" href={`tel:${site.phoneE164}`}><span className="mono">{copy.home.hero.call}</span>{site.phoneDisplay}</a>
            </div>
          </div>

          <div className="home-hero__visual" role="group" aria-label={copy.home.hero.imageLabel}>
            {heroVisuals.map(({ slug, captionClass }) => {
              const service = services.find((item) => item.slug === slug);
              if (!service) return null;
              return (
                <div className={`hero-visual__frame hero-visual__frame--${slug}`} key={slug}>
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    unoptimized
                    priority={slug === "uniforms"}
                    sizes="(max-width: 767px) 66vw, (max-width: 1200px) 42vw, 36vw"
                  />
                  <span className={`hero-visual__caption hero-visual__caption--${captionClass} mono`}>{service.index} / {service.shortTitle}</span>
                </div>
              );
            })}
            <RegistrationMark className="hero-visual__crosshair" />
          </div>
        </div>
        <div className="home-hero__ticker">
          <span className="eyebrow">{copy.home.hero.tickerLabel}</span>
          <Marquee label={copy.home.hero.tickerLabel}>
            {services.map((service) => (
              <span className="marquee__item" key={service.slug}>{service.shortTitle}<RegistrationMark /></span>
            ))}
          </Marquee>
        </div>
      </section>

      {site.stats.length > 0 || site.clients.length > 0 ? (
        <section className="proof-strip" aria-label={copy.home.proof.title}>
          <div className="container">
            {site.stats.length > 0 ? (
              <div className="proof-strip__stats">
                {site.stats.slice(0, 4).map((stat) => (
                  <div className="proof-stat" key={stat.label}><strong><CountUp value={stat.value} suffix={stat.suffix} /></strong><span>{stat.label}</span></div>
                ))}
              </div>
            ) : null}
            {site.clients.length > 0 ? (
              <div className="proof-logos" aria-label={copy.home.proof.clientOrganisations}>
                <Marquee label="Client organisations">
                  {site.clients.map((client) => <Image key={client.name} src={client.logo} alt={client.name} width={120} height={44} unoptimized />)}
                </Marquee>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="section section--paper services-section" id="services">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">{copy.home.services.eyebrow}</span>
              <h2>{copy.home.services.title}</h2>
            </div>
            <p>{copy.home.services.description}</p>
          </Reveal>
        </div>
        <HorizontalPin className="home-service-rail">
          {services.map((service) => <ServicePanel key={service.slug} service={service} />)}
        </HorizontalPin>
        <div className="container services-section__link">
          <TransitionLink className="text-link" href="/services">{copy.home.services.all}<span aria-hidden="true">↗</span></TransitionLink>
        </div>
      </section>

      <section className="section section--tint" id="industries">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">{copy.home.industries.eyebrow}</span>
              <h2>{copy.home.industries.title}</h2>
            </div>
            <p>{copy.home.industries.description}</p>
          </Reveal>
          <IndustryTabs />
          <TransitionLink className="text-link" href="/industries">{copy.home.industries.explore}<span aria-hidden="true">↗</span></TransitionLink>
        </div>
      </section>

      <section className="section section--paper" id="process">
        <div className="container">
          <Reveal className="section-head">
            <div className="section-head__copy">
              <span className="eyebrow">{copy.home.process.eyebrow}</span>
              <h2>{copy.home.process.title}</h2>
            </div>
            <p>{copy.home.process.description}</p>
          </Reveal>
          <ProcessSteps steps={process} />
        </div>
      </section>

      <section className="section section--paper" id="why-colorbenz">
        <div className="container why-layout">
          <Reveal className="why-layout__headline">
            <span className="eyebrow">{copy.home.why.eyebrow}</span>
            <h2>{copy.home.why.title}</h2>
          </Reveal>
          <ol className="why-list">
            {copy.home.why.points.map((point, index) => (
              <li key={point}><span className="mono">{String(index + 1).padStart(2, "0")}</span><span>{point}</span></li>
            ))}
          </ol>
        </div>
      </section>

      {site.testimonials.length > 0 ? (
        <section className="section section--tint">
          <div className="container">
            <div className="section-head">
              <div className="section-head__copy"><span className="eyebrow">{copy.home.testimonials.eyebrow}</span><h2>{copy.home.testimonials.title}</h2></div>
            </div>
            <TestimonialCarousel testimonials={site.testimonials} />
          </div>
        </section>
      ) : null}

      <QuoteBand />
    </>
  );
}
