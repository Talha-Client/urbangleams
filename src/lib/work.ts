export type CaseStudy = {
  slug: string;
  href: string;
  name: string;
  city: string;
  industry: string;
  headline: string;
  problem: string;
  built: string;
  pages: string[];
  note: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "harbour-batch",
    href: "/samples/harbour-batch",
    name: "Harbour Batch",
    city: "Brisbane",
    industry: "Cafe",
    headline: "An interactive riverside cafe storefront with a live menu filter and sample order tray.",
    problem:
      "Cafe sites often dump you on Instagram. Hours are wrong. The menu is a photo of a board.",
    built:
      "A carousel, menu search, dietary filters, price slider, custom drink options and a working sample order tray.",
    pages: ["Home", "Menu", "Visit", "Catering"],
    note: "Showcase concept. Not a real cafe.",
  },
  {
    slug: "clearhold",
    href: "/samples/clearhold",
    name: "Clearhold",
    city: "Sydney",
    industry: "Operations software",
    headline: "A responsive operations console with interactive charts, filters, and reporting.",
    problem:
      "Complex business data needs a clear visual hierarchy and useful filtering.",
    built:
      "A fictional analytics workspace with period and metric controls, a searchable project table, pagination and CSV exports.",
    pages: ["Home", "Product", "Security", "Contact"],
    note: "Showcase concept. Not a real company. All data is fictional.",
  },
  {
    slug: "atelier-sloane",
    href: "/samples/atelier-sloane",
    name: "Atelier Sloane",
    city: "Melbourne",
    industry: "Womenswear",
    headline: "An editorial concept store with collection filters, favourites and a sample shopping bag.",
    problem:
      "Fashion templates all look the same: grey sans, fake sale countdown, stock models.",
    built:
      "A responsive product catalogue with price and size filters, colour selection, quick-view modals, a lookbook carousel and sample checkout.",
    pages: ["Home", "Collections", "Making", "Visit"],
    note: "Showcase concept. Not a real label.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
