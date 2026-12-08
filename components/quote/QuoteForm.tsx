"use client";

import { useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { upload } from "@vercel/blob/client";
import { site } from "@/content/site";
import { copy, serviceNameBySlug } from "@/content/copy";
import { services } from "@/content/services";
import type { QuotePrefill, ServiceSlug } from "@/content/types";
import { quoteResponseSchema, quoteSchema } from "@/lib/validation/quote";

interface QuoteFormProps {
  prefill?: QuotePrefill;
  onSuccess?: () => void;
}

function nationalPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  const local = digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
  return local.slice(0, 10);
}

function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) return `+${digits}`;
  if (digits.length === 10) return `+91${digits}`;
  return value.trim();
}

function whatsappUrl(phone: string, summary: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(summary)}`;
}

function artworkContentType(fileName: string): string | null {
  const extension = fileName.split(".").at(-1)?.toLowerCase();
  if (extension === "pdf") return "application/pdf";
  if (extension === "png") return "image/png";
  if (extension === "jpg" || extension === "jpeg") return "image/jpeg";
  if (extension === "ai") return "application/postscript";
  return null;
}

export function QuoteForm({ prefill = {}, onSuccess }: QuoteFormProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedServices, setSelectedServices] = useState<ServiceSlug[]>(prefill.services ?? []);
  const [quantity, setQuantity] = useState("");
  const [requiredBy, setRequiredBy] = useState("");
  const [notes, setNotes] = useState("");
  const [name, setName] = useState(prefill.name ?? "");
  const [organisation, setOrganisation] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState(nationalPhone(prefill.phone ?? ""));
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [artwork, setArtwork] = useState<File | null>(null);
  const artworkInputRef = useRef<HTMLInputElement>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const startedAt = useRef("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "uploading" | "sending" | "success">("idle");
  const [firstName, setFirstName] = useState("");

  const whatsapp = site.whatsappE164
    ? whatsappUrl(
        site.whatsappE164,
        copy.quote.whatsappSummary
          .replace("{services}", selectedServices.map((slug) => serviceNameBySlug[slug]).join(", "))
          .replace("{quantity}", quantity),
      )
    : null;

  function markStart() {
    if (!startedAt.current) startedAt.current = String(Date.now());
  }

  function toggleService(slug: ServiceSlug) {
    setSelectedServices((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug],
    );
    setFieldErrors((current) => ({ ...current, services: "" }));
  }

  function validateField(field: "phone" | "email") {
    const currentPhone = normalizePhone(phone);
    const fieldResult =
      field === "phone"
        ? quoteSchema.shape.phone.safeParse(currentPhone)
        : quoteSchema.shape.email.safeParse(email);
    setFieldErrors((current) => ({
      ...current,
      [field]: fieldResult.success ? "" : fieldResult.error.issues[0]?.message ?? copy.quote.fieldFallback,
    }));
  }

  function clearArtwork() {
    setArtwork(null);
    setUploadProgress(null);
    setError("");
    if (artworkInputRef.current) artworkInputRef.current.value = "";
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setUploadProgress(null);
    if (!file) {
      setArtwork(null);
      return;
    }
    if (!artworkContentType(file.name) || file.size > 10 * 1024 * 1024) {
      setError(copy.quote.artworkHint);
      event.target.value = "";
      setArtwork(null);
      return;
    }
    setError("");
    setArtwork(file);
  }

  function continueToContact() {
    const nextErrors: Record<string, string> = {};
    if (selectedServices.length === 0) nextErrors.services = copy.quote.chooseServiceError;
    if (!quantity) nextErrors.quantity = copy.quote.chooseQuantityError;
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setError("");
    setStep(2);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const normalizedPhone = normalizePhone(phone);
    const parsed = quoteSchema.safeParse({
      services: selectedServices,
      quantity,
      requiredBy,
      notes,
      name,
      organisation,
      role,
      phone: normalizedPhone,
      email,
      city,
      website: honeypot,
      startedAt: startedAt.current,
    });
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      setError(copy.quote.errorInvalid);
      return;
    }

    const contentType = artwork ? artworkContentType(artwork.name) : null;
    const extension = artwork?.name.match(/\.([a-z0-9]+)$/i)?.[1]?.toLowerCase();
    if (artwork && (!contentType || !extension)) {
      setError(copy.quote.artworkHint);
      return;
    }

    let artworkPath: string | null = null;
    try {
      if (artwork && contentType && extension) {
        setStatus("uploading");
        setUploadProgress(0);
        const pathname = `enquiries/${crypto.randomUUID()}.${extension}`;
        const uploaded = await upload(pathname, artwork, {
          access: "private",
          handleUploadUrl: "/api/upload",
          contentType,
          onUploadProgress: (progress) => setUploadProgress(Math.round(progress.percentage)),
        });
        artworkPath = uploaded.pathname;
      }

      setStatus("sending");
      const form = new FormData();
      for (const slug of parsed.data.services) form.append("services", slug);
      form.append("quantity", parsed.data.quantity);
      form.append("requiredBy", parsed.data.requiredBy);
      form.append("notes", parsed.data.notes);
      form.append("name", parsed.data.name);
      form.append("organisation", parsed.data.organisation);
      form.append("role", parsed.data.role);
      form.append("phone", parsed.data.phone);
      form.append("email", parsed.data.email);
      form.append("city", parsed.data.city);
      form.append("website", parsed.data.website);
      form.append("startedAt", parsed.data.startedAt);
      if (artworkPath && artwork) {
        form.append("artworkPath", artworkPath);
        form.append("artworkName", artwork.name);
      }

      const response = await fetch("/api/quote", { method: "POST", body: form });
      const result: unknown = await response.json();
      const checked = quoteResponseSchema.safeParse(result);
      if (!response.ok || !checked.success || !checked.data.ok) {
        const code = checked.success && !checked.data.ok ? checked.data.error : "send_failed";
        setError(
          code === "rate_limited"
            ? copy.quote.errorRate
            : code === "invalid"
              ? copy.quote.errorInvalid
              : copy.quote.errorSend,
        );
        setStatus("idle");
        setUploadProgress(null);
        return;
      }
      setFirstName(name.trim().split(/\s+/)[0] ?? "");
      setStatus("success");
      setUploadProgress(null);
      onSuccess?.();
    } catch {
      setError(artwork && !artworkPath ? copy.quote.artworkUploadError : copy.quote.errorGeneric);
      setStatus("idle");
      setUploadProgress(null);
    }
  }

  const selectedNames = useMemo(
    () => selectedServices.map((slug) => serviceNameBySlug[slug]),
    [selectedServices],
  );

  if (status === "success") {
    return (
      <div className="quote-success" aria-live="polite">
        <svg className="quote-success__check" viewBox="0 0 54 54" fill="none" aria-hidden="true">
          <circle cx="27" cy="27" r="24" />
          <path d="m15 28 8 8 17-19" />
        </svg>
        <span className="eyebrow">{copy.quote.eyebrow}</span>
        <h3>{copy.quote.successTitle} {firstName}</h3>
        <p>{copy.quote.successBody}</p>
        <p className="text-muted">{copy.quote.successDetail}</p>
        {whatsapp ? (
          <a className="button button--dark" href={whatsapp} target="_blank" rel="noreferrer">
            {copy.quote.successWhatsapp}
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form className="quote-form" onSubmit={submit} onFocusCapture={markStart} onPointerDownCapture={markStart} noValidate>
      <div className="quote-form__topline">
        <span className="eyebrow">{step === 1 ? copy.quote.stepCountOne : copy.quote.stepCountTwo}</span>
        <span className="quote-form__step-name">{step === 1 ? copy.quote.stepOne : copy.quote.stepTwo}</span>
      </div>
      <div className="quote-progress" role="progressbar" aria-label={copy.quote.progressLabel} aria-valuemin={1} aria-valuemax={2} aria-valuenow={step}>
        <span style={{ transform: `scaleX(${step === 1 ? 0.5 : 1})` }} />
      </div>

      <div className="quote-form__honeypot" aria-hidden="true">
        <label htmlFor="quote-website">{copy.quote.honeypotLabel}</label>
        <input
          id="quote-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {step === 1 ? (
        <div className="quote-form__fields">
          <fieldset className="quote-fieldset">
            <legend>{copy.quote.servicesLabel}</legend>
            <div className="choice-grid">
              {services.map((service) => (
                <button
                  type="button"
                  className={`choice-chip ${selectedServices.includes(service.slug) ? "is-selected" : ""}`}
                  key={service.slug}
                  aria-pressed={selectedServices.includes(service.slug)}
                  onClick={() => toggleService(service.slug)}
                >
                  <span aria-hidden="true">{selectedServices.includes(service.slug) ? "−" : "+"}</span>
                  {service.shortTitle}
                </button>
              ))}
            </div>
            {fieldErrors.services ? <p className="field-error" aria-live="polite">{fieldErrors.services}</p> : null}
          </fieldset>

          <label className="form-field">
            <span>{copy.quote.quantityLabel}</span>
            <select value={quantity} onChange={(event) => setQuantity(event.target.value)} aria-invalid={Boolean(fieldErrors.quantity)}>
              <option value="">{copy.quote.quantityPlaceholder}</option>
              {copy.quote.quantityOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            {fieldErrors.quantity ? <span className="field-error" aria-live="polite">{fieldErrors.quantity}</span> : null}
          </label>

          <label className="form-field">
            <span>{copy.quote.dateLabel}</span>
            <input type="date" value={requiredBy} onChange={(event) => setRequiredBy(event.target.value)} />
          </label>

          <label className="form-field">
            <span>{copy.quote.notesLabel}</span>
            <textarea value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={1000} rows={3} />
            <small>{copy.quote.notesHint}</small>
          </label>

          <label className="form-field form-field--file">
            <span>{copy.quote.artworkLabel}</span>
            <input ref={artworkInputRef} type="file" accept=".pdf,.png,.jpg,.jpeg,.ai,application/pdf,image/png,image/jpeg,application/postscript" onChange={handleFile} />
            <small>{artwork ? artwork.name : copy.quote.artworkHint}</small>
          </label>
          {artwork ? <button className="button button--text artwork-remove" type="button" onClick={clearArtwork}>{copy.quote.artworkRemove}</button> : null}
        </div>
      ) : (
        <div className="quote-form__fields">
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>{copy.quote.nameLabel}</span>
              <input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={Boolean(fieldErrors.name)} />
              {fieldErrors.name ? <span className="field-error" aria-live="polite">{fieldErrors.name}</span> : null}
            </label>
            <label className="form-field">
              <span>{copy.quote.organisationLabel}</span>
              <input autoComplete="organization" value={organisation} onChange={(event) => setOrganisation(event.target.value)} aria-invalid={Boolean(fieldErrors.organisation)} />
              {fieldErrors.organisation ? <span className="field-error" aria-live="polite">{fieldErrors.organisation}</span> : null}
            </label>
          </div>
          <label className="form-field">
            <span>{copy.quote.roleLabel}</span>
            <input autoComplete="organization-title" value={role} onChange={(event) => setRole(event.target.value)} />
          </label>
          <div className="form-grid form-grid--two">
            <label className="form-field">
              <span>{copy.quote.phoneLabel}</span>
              <div className="phone-input"><span>+91</span><input type="tel" autoComplete="tel-national" inputMode="tel" value={phone} onChange={(event) => { setPhone(nationalPhone(event.target.value)); setFieldErrors((current) => ({ ...current, phone: "" })); }} onBlur={() => validateField("phone")} aria-invalid={Boolean(fieldErrors.phone)} /></div>
              {fieldErrors.phone ? <span className="field-error" aria-live="polite">{fieldErrors.phone}</span> : null}
            </label>
            <label className="form-field">
              <span>{copy.quote.emailLabel}</span>
              <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} onBlur={() => validateField("email")} aria-invalid={Boolean(fieldErrors.email)} />
              {fieldErrors.email ? <span className="field-error" aria-live="polite">{fieldErrors.email}</span> : null}
            </label>
          </div>
          <label className="form-field">
            <span>{copy.quote.cityLabel}</span>
            <input autoComplete="address-level2" value={city} onChange={(event) => setCity(event.target.value)} aria-invalid={Boolean(fieldErrors.city)} />
            {fieldErrors.city ? <span className="field-error" aria-live="polite">{fieldErrors.city}</span> : null}
          </label>
          <div className="quote-selected-summary">
            <span className="eyebrow">{copy.quote.selectedSummary}</span>
            <p>{selectedNames.join(" · ")} <span>— {quantity}</span></p>
          </div>
        </div>
      )}

      {error ? <p className="form-message form-message--error" role="alert">{error}</p> : null}
      {status === "uploading" ? (
        <div className="artwork-upload-status" role="status">
          <span>{copy.quote.artworkUploading} {uploadProgress ?? 0}%</span>
          <progress aria-label={copy.quote.artworkUploading} max={100} value={uploadProgress ?? 0} />
        </div>
      ) : null}

      <div className="quote-form__actions">
        {step === 1 ? (
          <button className="button button--dark button--wide" type="button" onClick={continueToContact}>{copy.quote.next}<span aria-hidden="true">↗</span></button>
        ) : (
          <>
            <button className="button button--text" type="button" onClick={() => setStep(1)}>{copy.quote.back}</button>
            <button className="button button--dark button--wide" type="submit" disabled={status !== "idle"}>
              {status === "uploading" ? copy.quote.artworkUploading : status === "sending" ? copy.quote.sending : copy.quote.submit}<span aria-hidden="true">↗</span>
            </button>
          </>
        )}
      </div>
      <span className="visually-hidden" aria-live="polite">{step === 1 ? copy.quote.stepOneAnnouncement : copy.quote.stepTwoAnnouncement}</span>
    </form>
  );
}
