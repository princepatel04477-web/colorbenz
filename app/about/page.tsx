import type { Metadata } from "next";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { QuoteBand } from "@/components/quote/QuoteBand";
import { site } from "@/content/site";
import { copy } from "@/content/copy";

export const metadata: Metadata = {
  title: "About ColorBenz",
  description: copy.about.intro,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero--dark">
        <div className="container page-hero__content">
          <span className="eyebrow">{copy.about.eyebrow}</span>
          <SplitHeading className="page-hero__title">{copy.about.title}</SplitHeading>
          <p className="page-hero__intro">{copy.about.intro}</p>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container about-intro">
          <span className="eyebrow about-intro__label">{site.address.city} · {site.address.state}</span>
          <div className="about-intro__text">
            <p>{copy.about.statement}</p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container roof-layout">
          <div className="roof-layout__heading">
            <span className="eyebrow">{copy.about.roofTitle}</span>
            <h2>{copy.about.roofTitle}</h2>
            <p>{copy.about.roofIntro}</p>
          </div>
          <ol className="roof-steps">
            {copy.about.roofSteps.map((step, index) => (
              <li key={step.title}><span className="mono">{String(index + 1).padStart(2, "0")}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container why-layout">
          <div className="why-layout__headline"><span className="eyebrow">{copy.home.why.eyebrow}</span><h2>{copy.about.whyTitle}</h2></div>
          <ol className="why-list">
            {copy.home.why.points.map((point, index) => <li key={point}><span className="mono">{String(index + 1).padStart(2, "0")}</span><span>{point}</span></li>)}
          </ol>
        </div>
      </section>

      {site.stats.length > 0 || site.clients.length > 0 ? (
        <section className="section section--dark">
          <div className="container about-proof">
            <h2>{copy.about.proofTitle}</h2>
            <div>
              {site.stats.length > 0 ? <p>{site.stats.map((stat) => `${new Intl.NumberFormat("en-IN").format(stat.value)}${stat.suffix} ${stat.label}`).join(" · ")}</p> : null}
              {site.clients.length > 0 ? <p>{site.clients.map((client) => client.name).join(" · ")}</p> : null}
            </div>
          </div>
        </section>
      ) : null}

      <QuoteBand />
    </>
  );
}
