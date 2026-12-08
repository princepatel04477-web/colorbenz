import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { z } from "zod";
import { getRequestIdentity, consumeRateLimit } from "@/lib/rate-limit";
import { logServerError } from "@/lib/logger";

export const runtime = "nodejs";

const generateTokenSchema = z.object({
  type: z.literal("blob.generate-client-token"),
  payload: z.object({
    pathname: z.string(),
    multipart: z.boolean(),
    clientPayload: z.string().nullable(),
  }),
});
const uploadCompletedSchema = z.object({
  type: z.literal("blob.upload-completed"),
  payload: z.object({
    blob: z.unknown(),
    tokenPayload: z.string().nullable().optional(),
  }),
});
const uploadBodySchema = z.discriminatedUnion("type", [generateTokenSchema, uploadCompletedSchema]);
const allowedPath = /^enquiries\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(pdf|png|jpe?g|ai)$/i;
const allowedContentTypes = ["application/pdf", "image/png", "image/jpeg", "application/postscript"];

export async function POST(request: Request): Promise<Response> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return Response.json({ ok: false, error: "upload_unavailable" }, { status: 503 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = uploadBodySchema.safeParse(rawBody);
  if (!parsed.success) return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  if (parsed.data.type === "blob.generate-client-token") {
    if (!allowedPath.test(parsed.data.payload.pathname)) {
      return Response.json({ ok: false, error: "invalid" }, { status: 400 });
    }
    const identity = getRequestIdentity(request);
    if (!(await consumeRateLimit("artwork-upload", identity, 10))) {
      return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }
  }
  const body = parsed.data as HandleUploadBody;

  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!allowedPath.test(pathname)) throw new Error("Invalid artwork path.");
        return {
          allowedContentTypes,
          maximumSizeInBytes: 10 * 1024 * 1024,
          validUntil: Date.now() + 10 * 60 * 1000,
          addRandomSuffix: false,
          ttlDays: 30,
        };
      },
    });
    return Response.json(result);
  } catch (error) {
    logServerError("Artwork upload token failed", error);
    return Response.json({ ok: false, error: "upload_failed" }, { status: 400 });
  }
}
