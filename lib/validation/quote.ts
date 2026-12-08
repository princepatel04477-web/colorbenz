import { z } from "zod";

const serviceSlugs = [
  "printing",
  "frames",
  "quilts-cushions",
  "id-cards",
  "uniforms",
  "school-shoes",
] as const;

const quantities = ["Under 100", "100–500", "500–2,000", "2,000–10,000", "10,000+"] as const;

export const quoteSchema = z.object({
  services: z.array(z.enum(serviceSlugs)).min(1, "Choose at least one product line."),
  quantity: z.enum(quantities, { errorMap: () => ({ message: "Choose an approximate quantity." }) }),
  requiredBy: z.string().max(40),
  notes: z.string().max(1000),
  name: z.string().trim().min(2).max(100),
  organisation: z.string().trim().min(2).max(150),
  role: z.string().max(120),
  phone: z
    .string()
    .transform((value) => value.replace(/[\s()-]/g, ""))
    .refine((value) => /^(?:\+91|91)?[6-9]\d{9}$/.test(value), {
      message: "Enter a valid Indian mobile number.",
    }),
  email: z.string().trim().email().max(254),
  city: z.string().trim().min(2).max(100),
  website: z.string().max(200),
  startedAt: z.string().regex(/^\d{10,}$/),
});

export type QuoteSubmission = z.infer<typeof quoteSchema>;

export const quoteResponseSchema = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true) }),
  z.object({
    ok: z.literal(false),
    error: z.enum(["rate_limited", "invalid", "send_failed"]),
  }),
]);

export type QuoteResponse = z.infer<typeof quoteResponseSchema>;
