import type { LocalBusiness, Organization, WithContext, WebSite } from "schema-dts";
import { site } from "@/content/site";

const websiteUrl = "https://colorbenz.com";
const address = {
  "@type": "PostalAddress" as const,
  streetAddress: `${site.address.line1}, ${site.address.line2}`,
  addressLocality: site.address.city,
  addressRegion: site.address.state,
  addressCountry: site.address.country,
  ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
};
const sameAs = site.socials.map((social) => social.url);

export const organizationSchema: WithContext<Organization> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: websiteUrl,
  logo: `${websiteUrl}/images/logo.svg`,
  telephone: site.phoneE164,
  email: site.email,
  address,
  sameAs,
};

export const localBusinessSchema: WithContext<LocalBusiness> = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  additionalType: "https://schema.org/Manufacturer",
  name: site.name,
  url: websiteUrl,
  logo: `${websiteUrl}/images/logo.svg`,
  telephone: site.phoneE164,
  email: site.email,
  address,
  areaServed: { "@type": "Country", name: "India" },
  sameAs,
  ...(site.hours ? { openingHours: site.hours } : {}),
  ...(site.geo
    ? {
        geo: {
          "@type": "GeoCoordinates" as const,
          latitude: site.geo.lat,
          longitude: site.geo.lng,
        },
      }
    : {}),
};

export const websiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: websiteUrl,
  inLanguage: "en-IN",
};
