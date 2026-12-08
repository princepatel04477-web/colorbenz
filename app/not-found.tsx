import { copy } from "@/content/copy";
import { TransitionLink } from "@/components/chrome/TransitionLink";

export default function NotFound() {
  return (
    <section className="page-hero page-hero--dark">
      <div className="container page-hero__content">
        <span className="eyebrow">{copy.notFound.eyebrow}</span>
        <h1>{copy.notFound.title}</h1>
        <p className="page-hero__intro">{copy.notFound.description}</p>
        <div className="page-hero__actions">
          <TransitionLink className="button button--light" href="/">{copy.notFound.home}<span aria-hidden="true">↗</span></TransitionLink>
          <TransitionLink className="page-hero__call" href="/services">{copy.notFound.services}</TransitionLink>
        </div>
      </div>
    </section>
  );
}
