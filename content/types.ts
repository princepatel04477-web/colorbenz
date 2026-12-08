export type ServiceSlug =
  | "printing"
  | "frames"
  | "quilts-cushions"
  | "id-cards"
  | "uniforms"
  | "school-shoes";

export type IndustrySlug =
  | "education"
  | "corporate"
  | "manufacturing"
  | "hospitality";

export interface SiteData {
  name: string;
  legalName: string;
  tagline: string;
  phoneDisplay: string;
  phoneE164: string;
  email: string;
  whatsappE164: string | null;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string | null;
    country: "IN";
  };
  geo: { lat: number; lng: number } | null;
  hours: string | null;
  gstin: string | null;
  foundedYear: number | null;
  stats: Array<{ value: number; suffix: string; label: string }>;
  clients: Array<{ name: string; logo: string }>;
  testimonials: Array<{ quote: string; name: string; role: string; org: string }>;
  socials: Array<{
    platform: "instagram" | "linkedin" | "facebook" | "youtube";
    url: string;
  }>;
}

export interface Service {
  slug: ServiceSlug;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  capabilities: string[];
  process: Array<{ step: string; detail: string }>;
  specs: Array<{ label: string; value: string }>;
  minOrder: string | null;
  industries: IndustrySlug[];
  image: { src: string; alt: string };
  gallery: Array<{ src: string; alt: string }>;
  faqs: Array<{ q: string; a: string }>;
  seo: { title: string; h1: string; description: string; keyword: string };
}

export interface Industry {
  slug: IndustrySlug;
  title: string;
  summary: string;
  serviceSlugs: ServiceSlug[];
}

export interface QuotePrefill {
  services?: ServiceSlug[];
  name?: string;
  phone?: string;
}
