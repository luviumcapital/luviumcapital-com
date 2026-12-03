"use client";

import { SqueezeCarousel, type SqueezeSlide } from "@/components/ui/carousel-squeeze";

/** A wordmark for the corner of the open panel, matching the reference demo's own mark() helper. */
const mark = (text: string) => (
  <span className="text-sm font-medium tracking-tight text-white">{text}</span>
);

// Real portfolio data only: descriptions and domains are the companies' own,
// nothing invented. Ownership is "wholly owned" per Luvium Holdings' existing
// structure, matching the language already used across the Luvium sites.
const slides: SqueezeSlide[] = [
  {
    id: "luvium-capital",
    title: "Luvium Capital.",
    description:
      "Floor plan finance for vehicle dealerships in rural and underserved regions of South Africa. Wholly owned.",
    action: "Visit Luvium Capital",
    href: "https://www.luvium.co.za/",
    target: "_blank",
    overlay: mark("Luvium Capital"),
    background: "linear-gradient(135deg, #0A1F44 0%, #132a5c 60%, #1c3a77 100%)",
  },
  {
    id: "ufunda",
    title: "Ufunda.",
    description:
      "An online platform that simplifies bursary applications for students across South Africa. Wholly owned.",
    action: "Visit Ufunda",
    href: "https://www.ufunda.co.za/",
    target: "_blank",
    overlay: mark("Ufunda"),
    background: "linear-gradient(135deg, #132a5c 0%, #0A1F44 55%, #0d1f44 100%)",
  },
  {
    id: "dolcevita-auto",
    title: "DolceVita Auto.",
    description:
      "Rent-to-own vehicles for customers across South Africa. Wholly owned.",
    action: "Visit DolceVita Auto",
    href: "https://www.dolcevitaauto.co.za/",
    target: "_blank",
    overlay: mark("DolceVita Auto"),
    background: "linear-gradient(135deg, #0A1F44 0%, #1c3a77 55%, #8a7324 100%)",
  },
];

export default function PortfolioCarousel() {
  return (
    <SqueezeCarousel
      slides={slides}
      label="Portfolio"
      radius={8}
      accent="var(--gold)"
      accentForeground="var(--navy)"
      style={{ fontFamily: "var(--sans)" }}
    />
  );
}
