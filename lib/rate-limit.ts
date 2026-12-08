import { logServerError } from "@/lib/logger";

const windowMs = 60 * 60 * 1000;
const submissionsByKey = new Map<string, number[]>();

function consumeInMemory(key: string, maximum: number): boolean {
  const now = Date.now();
  const recent = (submissionsByKey.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= maximum) {
    submissionsByKey.set(key, recent);
    return false;
  }
  recent.push(now);
  submissionsByKey.set(key, recent);
  return true;
}

function getCount(result: unknown): number | null {
  if (!Array.isArray(result)) return null;
  const first = result[0];
  if (typeof first !== "object" || first === null || !("result" in first)) return null;
  return typeof first.result === "number" ? first.result : null;
}

export async function consumeRateLimit(
  scope: string,
  identity: string,
  maximum: number,
): Promise<boolean> {
  const key = `colorbenz:${scope}:${identity}`;
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const response = await fetch(`${redisUrl.replace(/\/+$/, "")}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, 3600]]),
      });
      if (response.ok) {
        const count = getCount(await response.json());
        if (count !== null) return count <= maximum;
      }
      logServerError("Upstash rate limit unavailable; using in-memory limiter", response.statusText);
    } catch (error) {
      logServerError("Upstash rate limit unavailable; using in-memory limiter", error);
    }
  }

  return consumeInMemory(key, maximum);
}

export function getRequestIdentity(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const identity = forwarded || request.headers.get("x-real-ip") || "unknown";
  return identity.slice(0, 128);
}
