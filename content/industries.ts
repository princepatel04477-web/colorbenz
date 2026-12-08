import type { Industry } from "@/content/types";

export const industries: Industry[] = [
  {
    slug: "education",
    title: "Educational institutions",
    summary:
      "A coordinated supply partner for schools and education groups ordering uniforms, shoes, ID cards and printed material across a term or campus network.",
    serviceSlugs: ["uniforms", "school-shoes", "id-cards", "printing"],
  },
  {
    slug: "corporate",
    title: "Corporate offices",
    summary:
      "Branded workplace essentials for teams that need consistent identity across onboarding, daily wear, internal communication and shared spaces.",
    serviceSlugs: ["id-cards", "uniforms", "printing", "frames"],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing units",
    summary:
      "Practical workwear, identification and print collateral coordinated around the requirements of a production environment and its teams.",
    serviceSlugs: ["uniforms", "id-cards", "printing"],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    summary:
      "Soft furnishings, team uniforms, frames and printed pieces for hotels and guest-facing spaces that need a consistent visual language.",
    serviceSlugs: ["quilts-cushions", "uniforms", "frames", "printing"],
  },
];
