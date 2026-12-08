export function logServerError(message: string, error: unknown): void {
  if (process.env.NODE_ENV !== "development") return;
  const detail = error instanceof Error ? error.message : String(error);
  process.stderr.write(`[colorbenz] ${message}: ${detail}\n`);
}
