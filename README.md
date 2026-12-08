# ColorBenz Print Solution

A multi-page, enquiry-focused site for ColorBenz Print Solution, Surat. The site positions ColorBenz as an institutional manufacturing partner for education, corporate, manufacturing and hospitality buyers.

## Local development

```bash
corepack pnpm install
corepack pnpm dev
```

The app uses Next.js App Router, TypeScript, Tailwind CSS v4, Motion, GSAP, Lenis and Anime.js. Fonts are bundled locally from Fontsource packages so builds do not depend on Google Fonts being reachable.

## Client material to add before launch

The repository did not include the old site's image assets or client-supplied materials. The current six product visuals are original vector illustrations, clearly used as product studies rather than documentary photography. Replace them with approved ColorBenz photography when supplied:

- `public/images/printing.svg`
- `public/images/frames.svg`
- `public/images/quilts-cushions.svg`
- `public/images/id-cards.svg`
- `public/images/uniforms.svg`
- `public/images/school-shoes.svg`

The business data model intentionally has empty `stats`, `clients`, `testimonials` and `socials` arrays, and null values for WhatsApp, hours, GSTIN, founded year and geo coordinates. Add only client-confirmed values in `content/site.ts`; proof sections hide when those arrays are empty. Confirm the legal name and postal code before adding them.

## Enquiry email setup

Copy `.env.example` to `.env.local` and set:

- `RESEND_API_KEY`
- `QUOTE_TO_EMAIL` (defaults to `info@colorbenz.com`)
- `QUOTE_FROM_EMAIL` (a sender verified with Resend)
- `BLOB_READ_WRITE_TOKEN` (optional; enables private artwork uploads)
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (optional; shared rate limiting)

The quote API sends the business an HTML enquiry summary and sends the customer a confirmation. Optional artwork is limited to PDF, PNG, JPG or AI files up to 10 MB. Files upload directly to a private Vercel Blob store, are attached to the business notification, and expire after 30 days. Set `BLOB_READ_WRITE_TOKEN` to enable uploads; quote enquiries without artwork do not need Blob.

Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared rate limiting across instances. Quotes are limited to five per IP per hour and upload-token requests to ten per IP per hour. Without Upstash, an in-memory limiter is used and resets when a server instance restarts.

## Deployment

1. Create a Vercel project connected to this repository and deploy the active branch.
2. Configure the environment variables above in Vercel. Verify the sending domain in Resend and publish its SPF/DKIM records on `colorbenz.com` before sending live enquiries.
3. Add `colorbenz.com` and `www.colorbenz.com` in Vercel. Configure Cloudflare DNS records exactly as Vercel specifies; use DNS-only (grey cloud) for the Vercel records and redirect `www` to the apex domain.
4. Set up 301 redirects for any legacy paths or section anchors that are still receiving traffic. The new sitemap contains 11 canonical URLs: home, the services index, six service pages, industries, about and contact.
5. Create/verify the Google Business Profile using the exact site NAP: ColorBenz Print Solution, 926, 9th Floor, Belgium Tower, Ring Road, beside Japan Market, Surat, Gujarat, +91 90333 32299. Add hours and a map pin only after the client confirms them.

## Quality checks

```bash
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm build
```
