import { get } from "@vercel/blob";
import { Resend } from "resend";
import { quoteSchema } from "@/lib/validation/quote";
import type { ServiceSlug } from "@/content/types";
import { site } from "@/content/site";
import { copy, serviceNameBySlug } from "@/content/copy";
import { consumeRateLimit, getRequestIdentity } from "@/lib/rate-limit";
import { logServerError } from "@/lib/logger";

export const runtime = "nodejs";

const maxPerWindow = 5;
const maxQuoteRequestBytes = 64 * 1024;
const maxArtworkSize = 10 * 1024 * 1024;
const artworkPathPattern = /^enquiries\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|png|jpe?g|ai)$/i;
const artworkContentTypes = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "application/postscript",
]);

function jsonError(error: "rate_limited" | "invalid" | "send_failed", status: number): Response {
  return Response.json({ ok: false, error }, { status });
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character] ?? character;
  });
}

function isServiceSlug(value: FormDataEntryValue): value is ServiceSlug {
  return typeof value === "string" && [
    "printing",
    "frames",
    "quilts-cushions",
    "id-cards",
    "uniforms",
    "school-shoes",
  ].includes(value);
}

export async function POST(request: Request): Promise<Response> {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxQuoteRequestBytes) return jsonError("invalid", 413);

  const identity = getRequestIdentity(request);
  if (!(await consumeRateLimit("quote", identity, maxPerWindow))) return jsonError("rate_limited", 429);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonError("invalid", 400);
  }

  const rawServices = form.getAll("services").filter(isServiceSlug);
  const body = {
    services: rawServices,
    quantity: form.get("quantity"),
    requiredBy: form.get("requiredBy") ?? "",
    notes: form.get("notes") ?? "",
    name: form.get("name"),
    organisation: form.get("organisation"),
    role: form.get("role") ?? "",
    phone: form.get("phone"),
    email: form.get("email"),
    city: form.get("city"),
    website: form.get("website") ?? "",
    startedAt: form.get("startedAt"),
  };
  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) return jsonError("invalid", 400);

  const startedAt = Number(parsed.data.startedAt);
  const elapsed = Date.now() - startedAt;
  if (parsed.data.website.length > 0 || !Number.isFinite(startedAt) || elapsed < 3000 || elapsed > 24 * 60 * 60 * 1000) {
    return jsonError("invalid", 400);
  }

  const artworkPathEntry = form.get("artworkPath");
  const artworkNameEntry = form.get("artworkName");
  if (form.has("artwork")) return jsonError("invalid", 400);
  if ((artworkPathEntry === null) !== (artworkNameEntry === null)) return jsonError("invalid", 400);

  let artworkAttachment: { filename: string; content: string } | undefined;
  let safeArtworkName = "";
  if (artworkPathEntry !== null && artworkNameEntry !== null) {
    if (typeof artworkPathEntry !== "string" || typeof artworkNameEntry !== "string") {
      return jsonError("invalid", 400);
    }
    const pathMatch = artworkPathPattern.exec(artworkPathEntry);
    const requestedName = artworkNameEntry.trim();
    safeArtworkName = requestedName.replace(/[^\w.-]/g, "_").slice(0, 150);
    const pathExtension = pathMatch?.[1]?.toLowerCase();
    if (
      !pathMatch ||
      !safeArtworkName ||
      !pathExtension ||
      !safeArtworkName.toLowerCase().endsWith(`.${pathExtension}`)
    ) {
      return jsonError("invalid", 400);
    }
    if (!process.env.BLOB_READ_WRITE_TOKEN) return jsonError("send_failed", 503);

    try {
      const storedArtwork = await get(artworkPathEntry, { access: "private" });
      if (
        !storedArtwork ||
        storedArtwork.statusCode !== 200 ||
        storedArtwork.blob.size > maxArtworkSize ||
        !artworkContentTypes.has(storedArtwork.blob.contentType)
      ) {
        return jsonError("invalid", 400);
      }
      const bytes = await new Response(storedArtwork.stream).arrayBuffer();
      if (bytes.byteLength > maxArtworkSize) return jsonError("invalid", 400);
      artworkAttachment = {
        filename: safeArtworkName,
        content: Buffer.from(bytes).toString("base64"),
      };
    } catch (error) {
      logServerError("Artwork could not be retrieved", error);
      return jsonError("send_failed", 502);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  if (!apiKey || !from) return jsonError("send_failed", 503);

  const serviceNames = parsed.data.services.map((slug) => serviceNameBySlug[slug]);
  const rows: Array<[string, string]> = [
    [copy.email.productLines, serviceNames.join(", ")],
    [copy.email.quantity, parsed.data.quantity],
    [copy.email.requiredBy, parsed.data.requiredBy || copy.email.notSpecified],
    [copy.email.name, parsed.data.name],
    [copy.email.organisation, parsed.data.organisation],
    [copy.email.role, parsed.data.role || copy.email.notSpecified],
    [copy.email.phone, parsed.data.phone],
    [copy.email.email, parsed.data.email],
    [copy.email.city, parsed.data.city],
    [copy.email.notes, parsed.data.notes || copy.email.notSpecified],
  ];
  const table = rows
    .map(([label, value]) => `<tr><th align="left" style="padding:10px 12px;border-bottom:1px solid #d5ded8;color:#4a5a51;font-weight:500">${escapeHtml(label)}</th><td style="padding:10px 12px;border-bottom:1px solid #d5ded8;color:#13201a">${escapeHtml(value)}</td></tr>`)
    .join("");
  const attachments = artworkAttachment ? [artworkAttachment] : undefined;
  const resend = new Resend(apiKey);
  const to = process.env.QUOTE_TO_EMAIL || site.email;

  try {
    const sent = await resend.emails.send({
      from,
      to,
      replyTo: parsed.data.email,
      subject: `${copy.email.newEnquiry} · ${serviceNames.join(", ")}`,
      html: `<div style="font-family:Arial,sans-serif;color:#13201a;max-width:680px"><p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#174d2c">${escapeHtml(site.name)} · ${escapeHtml(copy.email.newEnquiry)}</p><h1 style="font-size:26px;font-weight:600">${escapeHtml(parsed.data.name)} · ${escapeHtml(parsed.data.organisation)}</h1><table style="width:100%;border-collapse:collapse">${table}</table>${artworkAttachment ? `<p>${escapeHtml(copy.email.artworkAttached)}: ${escapeHtml(safeArtworkName)}</p>` : ""}</div>`,
      attachments,
    });
    if (sent.error) {
      logServerError("Resend rejected enquiry", sent.error);
      return jsonError("send_failed", 502);
    }

    const confirmation = await resend.emails.send({
      from,
      to: parsed.data.email,
      subject: copy.email.customerSubject,
      html: `<div style="font-family:Arial,sans-serif;color:#13201a;max-width:600px"><p style="font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#174d2c">${escapeHtml(site.name)}</p><h1 style="font-size:26px;font-weight:600">${escapeHtml(copy.email.confirmationTitle)} ${escapeHtml(parsed.data.name.split(/\s+/)[0] ?? "")}.</h1><p>${escapeHtml(copy.email.confirmationLead)} ${escapeHtml(serviceNames.join(", "))}. ${escapeHtml(copy.email.confirmationBody)}</p><p>${escapeHtml(copy.email.directCall)} <a href="tel:${site.phoneE164}">${escapeHtml(site.phoneDisplay)}</a>.</p></div>`,
    });
    if (confirmation.error) logServerError("Customer confirmation email failed", confirmation.error);
    return Response.json({ ok: true });
  } catch (error) {
    logServerError("Enquiry email failed", error);
    return jsonError("send_failed", 502);
  }
}
