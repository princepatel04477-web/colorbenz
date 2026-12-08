"use client";

import { useState, type FormEvent } from "react";
import { copy } from "@/content/copy";
import { services } from "@/content/services";
import type { ServiceSlug } from "@/content/types";
import { useQuote } from "@/components/quote/QuoteProvider";

export function QuoteBand({ className = "" }: { className?: string }) {
  const { openQuote } = useQuote();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<ServiceSlug | "">("");
  const [error, setError] = useState("");

  function continueToQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !service) {
      setError(copy.home.quoteBand.requiredFields);
      return;
    }
    setError("");
    openQuote({ name: name.trim(), phone: phone.trim(), services: [service] });
  }

  return (
    <section className={`quote-band ${className}`} id="contact">
      <div className="container quote-band__grid">
        <div className="quote-band__copy">
          <span className="eyebrow">{copy.home.quoteBand.eyebrow}</span>
          <h2>{copy.home.quoteBand.title}</h2>
          <p>{copy.home.quoteBand.description}</p>
        </div>
        <form className="quote-mini-form" onSubmit={continueToQuote}>
          <label className="mini-field">
            <span>{copy.home.quoteBand.name}</span>
            <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
          </label>
          <label className="mini-field">
            <span>{copy.home.quoteBand.phone}</span>
            <input value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" type="tel" />
          </label>
          <label className="mini-field">
            <span>{copy.home.quoteBand.product}</span>
            <select value={service} onChange={(event) => setService(event.target.value as ServiceSlug | "")}>
              <option value="">{copy.home.quoteBand.choose}</option>
              {services.map((item) => <option key={item.slug} value={item.slug}>{item.shortTitle}</option>)}
            </select>
          </label>
          {error ? <p className="mini-form-error" role="alert">{error}</p> : null}
          <button className="button button--paper button--wide" type="submit">{copy.home.quoteBand.submit}<span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </section>
  );
}
