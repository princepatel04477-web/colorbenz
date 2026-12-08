import type { Service } from "@/content/types";

const sharedProcess = [
  {
    step: "Brief & sampling",
    detail:
      "We review the product, artwork or reference, quantities and delivery context, then agree on the sample approach.",
  },
  {
    step: "Approval",
    detail:
      "The customer reviews the agreed sample or specification before the production run is scheduled.",
  },
  {
    step: "Production with QC",
    detail:
      "Production follows the approved brief, with checks carried through the relevant stages.",
  },
  {
    step: "Dispatch",
    detail:
      "Packing and dispatch details are confirmed with the customer at quotation and before the order leaves.",
  },
];

export const services: Service[] = [
  {
    slug: "printing",
    index: "01",
    title: "Printing & commercial print",
    shortTitle: "Printing",
    summary:
      "Offset and digital print for organisations bringing campaign, communication and day-to-day collateral together.",
    intro:
      "ColorBenz is a printing press in Surat for institutions that need offset or digital printing, marketing and branding collateral, and bulk or custom print runs. The brief, artwork and order quantity are reviewed before production is confirmed.",
    capabilities: [
      "Offset and digital printing for a range of institutional requirements.",
      "Marketing and branding collateral coordinated around the approved artwork.",
      "Bulk and custom print runs scoped to the format and quantity in the brief.",
    ],
    process: sharedProcess,
    specs: [],
    minOrder: null,
    industries: ["education", "corporate", "manufacturing", "hospitality"],
    image: {
      src: "/images/printing.svg",
      alt: "Illustrated print study with layered paper sheets, registration marks and ink swatches",
    },
    gallery: [],
    faqs: [
      {
        q: "What information should I share for a print quotation?",
        a: "Share the intended format, quantity, artwork or reference, and where the material will be used. The team can then confirm the production approach and quotation.",
      },
      {
        q: "Can I review a sample before a bulk run?",
        a: "Sampling can be discussed as part of the brief. The sample format and approval step are confirmed before the production run is scheduled.",
      },
      {
        q: "How long does a print order take?",
        a: "Lead time depends on the brief, quantity, material and approval process. The delivery schedule is confirmed at quotation.",
      },
      {
        q: "Can you work from custom artwork?",
        a: "Yes. Share the artwork or a clear reference with the enquiry so the team can review it and confirm what is needed before production.",
      },
    ],
    seo: {
      title: "Printing press in Surat",
      h1: "Printing press in Surat",
      description:
        "Offset and digital printing, marketing collateral and bulk custom print runs for schools, corporates and institutions in Surat.",
      keyword: "printing press in Surat",
    },
  },
  {
    slug: "frames",
    index: "02",
    title: "Frame manufacturing",
    shortTitle: "Frames",
    summary:
      "Precision-made frames for commercial display, institutional spaces and decorative use, with bulk production available.",
    intro:
      "ColorBenz is a photo frame manufacturer in Surat for commercial, institutional and decorative requirements. Each brief is reviewed for the intended use, finish and quantity, with sampling and production details confirmed before the order moves ahead.",
    capabilities: [
      "Precision frame manufacturing for commercial and decorative applications.",
      "Bulk production planned around the approved format and finish.",
      "Custom requirements reviewed through a sample or reference before production.",
    ],
    process: sharedProcess,
    specs: [],
    minOrder: null,
    industries: ["corporate", "hospitality"],
    image: {
      src: "/images/frames.svg",
      alt: "Illustrated framed print with a deep green border and a simple botanical artwork",
    },
    gallery: [],
    faqs: [
      {
        q: "What should I include in a frame enquiry?",
        a: "Include the intended use, approximate size or reference, finish preference and quantity. The team will review the brief and confirm available options.",
      },
      {
        q: "Can I request a sample or finish reference?",
        a: "Sampling and finish references can be discussed during briefing. The sample and approval approach is agreed before production.",
      },
      {
        q: "What is the lead time for a frame order?",
        a: "Lead time depends on the frame brief, approved finish and order quantity. The schedule is confirmed at quotation.",
      },
      {
        q: "Can frames be made for a commercial space?",
        a: "Share the space, intended display and quantity in your enquiry. The team can review whether the requirement suits a bulk production brief.",
      },
    ],
    seo: {
      title: "Photo frame manufacturer in Surat",
      h1: "Photo frame manufacturer in Surat",
      description:
        "Precision photo frame manufacturing in Surat for commercial display, institutional spaces and decorative use, with bulk production.",
      keyword: "photo frame manufacturer Surat",
    },
  },
  {
    slug: "quilts-cushions",
    index: "03",
    title: "Quilts & cushion manufacturing",
    shortTitle: "Quilts & cushions",
    summary:
      "Institutional soft furnishings with fabric, filling and custom design discussed around the use and order brief.",
    intro:
      "ColorBenz is a quilt and cushion manufacturer in Surat supporting institutional supply and custom requirements. Fabric, filling, design references and quantities are reviewed together so the sample and production details can be confirmed at quotation.",
    capabilities: [
      "Quilt and cushion supply for institutional and hospitality requirements.",
      "Fabric and filling preferences reviewed against the intended use.",
      "Custom designs discussed through a sample or reference before bulk production.",
    ],
    process: sharedProcess,
    specs: [],
    minOrder: null,
    industries: ["hospitality"],
    image: {
      src: "/images/quilts-cushions.svg",
      alt: "Illustrated quilt and cushion study showing folded green fabric and stitched panels",
    },
    gallery: [],
    faqs: [
      {
        q: "What details are useful for a soft-furnishing enquiry?",
        a: "Share the intended setting, approximate quantity, fabric or filling preferences and any design reference. The team will review the brief before quoting.",
      },
      {
        q: "Can a custom design be sampled?",
        a: "A sample or reference review can be part of the brief. The required sample and approval process are agreed before production.",
      },
      {
        q: "How is the delivery timeline decided?",
        a: "The lead time depends on the design, materials, order quantity and approvals. It is confirmed at quotation.",
      },
      {
        q: "Do you handle institutional quantities?",
        a: "Institutional supply is part of the product line. Share your quantity and delivery context so the team can review the requirement and confirm the production plan.",
      },
    ],
    seo: {
      title: "Quilt and cushion manufacturer in Surat",
      h1: "Quilt and cushion manufacturer in Surat",
      description:
        "Institutional quilts and cushions in Surat, with fabric, filling and custom design reviewed for hospitality and bulk supply.",
      keyword: "quilt and cushion manufacturer Surat",
    },
  },
  {
    slug: "id-cards",
    index: "04",
    title: "ID card manufacturing",
    shortTitle: "ID cards",
    summary:
      "School and corporate identity cards planned for clear identification, durable everyday use and coordinated bulk supply.",
    intro:
      "ColorBenz provides ID card printing in Surat for schools and corporate teams. Card artwork, identification requirements, finish and quantities are reviewed with the customer before a sample is approved and bulk supply is confirmed.",
    capabilities: [
      "School and corporate ID cards for organised identification requirements.",
      "High-durability finish selected around the expected day-to-day use.",
      "Bulk supply coordinated against approved artwork and customer details.",
    ],
    process: sharedProcess,
    specs: [],
    minOrder: null,
    industries: ["education", "corporate", "manufacturing"],
    image: {
      src: "/images/id-cards.svg",
      alt: "Illustrated school and workplace ID cards with photo panels and green identity bands",
    },
    gallery: [],
    faqs: [
      {
        q: "What information is needed to quote ID cards?",
        a: "Share the organisation type, approximate quantity, artwork or brand reference, card requirements and any personalisation details. The team will confirm the production brief.",
      },
      {
        q: "Can we approve the card design before bulk supply?",
        a: "Yes. Artwork or a sample is reviewed with the customer before the production run is confirmed.",
      },
      {
        q: "How long does ID card production take?",
        a: "The schedule depends on quantities, artwork approval and the information supplied. The lead time is confirmed at quotation.",
      },
      {
        q: "Are ID cards available for schools and companies?",
        a: "The product line covers school and corporate ID cards. Share the intended use and quantity so the brief can be scoped correctly.",
      },
    ],
    seo: {
      title: "ID card printing in Surat",
      h1: "ID card printing in Surat",
      description:
        "School and corporate ID card printing in Surat with durable finishes, approved artwork and bulk institutional supply.",
      keyword: "ID card printing Surat",
    },
  },
  {
    slug: "uniforms",
    index: "05",
    title: "Uniform manufacturing",
    shortTitle: "Uniforms",
    summary:
      "School, corporate and industrial wear developed around an organisation's requirements, approved samples and custom branding.",
    intro:
      "ColorBenz is a school uniform manufacturer in Surat for institutions that need consistent garments and coordinated bulk supply. School, corporate and industrial wear is scoped from the brief, sample and branding requirements before production is confirmed.",
    capabilities: [
      "School uniforms coordinated for the institution's agreed garment brief.",
      "Corporate and industrial wear discussed around the working environment.",
      "Custom branding and bulk requirements reviewed against an approved sample.",
    ],
    process: sharedProcess,
    specs: [],
    minOrder: null,
    industries: ["education", "corporate", "manufacturing", "hospitality"],
    image: {
      src: "/images/uniforms.svg",
      alt: "Illustrated school uniform set with a pressed shirt, pleated skirt and folded fabric swatches",
    },
    gallery: [],
    faqs: [
      {
        q: "How should a school begin a uniform enquiry?",
        a: "Share the garment requirements, approximate quantities, size or sample reference, colours and any branding details. The team will review the brief with you.",
      },
      {
        q: "Can we approve a uniform sample before production?",
        a: "Sampling and approval are part of the process. The sample details and approval step are agreed before the bulk run is scheduled.",
      },
      {
        q: "What is the lead time for uniforms?",
        a: "The lead time depends on the garment brief, quantity, sample approvals and dispatch context. It is confirmed at quotation.",
      },
      {
        q: "Can you make corporate or industrial wear?",
        a: "Corporate and industrial wear are included in the uniform product line. Share the working context, garment requirements and approximate order quantity to scope the brief.",
      },
    ],
    seo: {
      title: "School uniform manufacturer in Surat",
      h1: "School uniform manufacturer in Surat",
      description:
        "School uniform manufacturing in Surat for educational institutions, with corporate and industrial wear and bulk custom branding.",
      keyword: "school uniform manufacturer Surat",
    },
  },
  {
    slug: "school-shoes",
    index: "06",
    title: "School shoe manufacturing",
    shortTitle: "School shoes",
    summary:
      "Primary and secondary school shoes focused on comfort, durable sole and stitching, and bulk institutional supply.",
    intro:
      "ColorBenz is a school shoes manufacturer in Surat for primary and secondary school supply. The shoe style, sole and stitching requirements, size range and quantities are reviewed with the institution before sampling and a production schedule are confirmed.",
    capabilities: [
      "Primary and secondary school shoes for institutional requirements.",
      "High-durability sole and stitching discussed for regular school use.",
      "Comfort-focused design and bulk supply planned around the approved brief.",
    ],
    process: sharedProcess,
    specs: [],
    minOrder: null,
    industries: ["education"],
    image: {
      src: "/images/school-shoes.svg",
      alt: "Illustrated pair of black school shoes with durable stitched uppers and green sole detail",
    },
    gallery: [],
    faqs: [
      {
        q: "What should we include in a school shoe brief?",
        a: "Share the age or grade range, size requirements, shoe reference, approximate quantities and delivery context. The team can then review the appropriate sample approach.",
      },
      {
        q: "Can the school review a sample pair?",
        a: "A sample can be discussed as part of the order brief. The sample and approval approach is confirmed before bulk production.",
      },
      {
        q: "When will the delivery schedule be confirmed?",
        a: "The lead time depends on the approved style, size range, quantities and dispatch requirements. It is confirmed at quotation.",
      },
      {
        q: "Do you supply both primary and secondary school shoes?",
        a: "The product line covers primary and secondary school shoes. Share the size range and quantity so the team can review the requirement.",
      },
    ],
    seo: {
      title: "School shoes manufacturer in Surat",
      h1: "School shoes manufacturer in Surat",
      description:
        "School shoe manufacturing in Surat for primary and secondary institutions, with durable soles, stitching and bulk supply.",
      keyword: "school shoes manufacturer Surat",
    },
  },
];
