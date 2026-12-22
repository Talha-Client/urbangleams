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
    slug: "relay",
    href: "/samples/relay",
    name: "Relay Network",
    city: "Australia",
    industry: "Distributed systems",
    headline: "A distributed ledger observability platform with interactive telemetry and a searchable block explorer.",
    problem: "Complex network data can be difficult to inspect. Operators need a unified view of performance, nodes and records.",
    built: "A responsive dashboard with simulated live activity, interactive graph controls, region filters, node inspection, block details, pagination, CSV export and light/dark appearances.",
    pages: ["Overview", "Nodes", "Block explorer", "Activity"],
    note: "Fictional network demonstration. No real currency, wallet or trading functionality.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((item) => item.slug === slug);
}
