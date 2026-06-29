import type { Metadata, Viewport } from "next";
import "@/styles.css";
import { SITE_URL, MONTHLY_RENT, AVAILABLE_DATE, AVAILABLE_ISO } from "@/lib/appConfig";

const OG_IMAGE = `${SITE_URL}/photos/og.jpg`;
const OG_IMAGE_ALT = "Front exterior of 3203 172nd St SE, Bothell, WA";
const DESCRIPTION = `4 bed / 2.5 bath single-family home for rent in Bothell, WA. Available ${AVAILABLE_DATE}. $${MONTHLY_RENT.toLocaleString()}/month.`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#c96442",
};

export const metadata: Metadata = {
  title: {
    default: "Kamboj@3203 — 3203 172nd St SE, Bothell, WA · For Rent",
    template: "%s — Kamboj@3203",
  },
  description: DESCRIPTION,
  keywords:
    "Bothell rental, 4 bedroom rental, Snohomish County rental, single family home Bothell WA, Kamboj@3203",
  authors: [{ name: "Deepak Kamboj" }],
  robots: { index: true, follow: true },
  openGraph: {
    siteName: "Kamboj@3203",
    title: "Kamboj@3203 — 3203 172nd St SE, Bothell, WA · For Rent",
    description: DESCRIPTION,
    type: "website",
    url: `${SITE_URL}/`,
    images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT, width: 1200, height: 800 }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamboj@3203 — 3203 172nd St SE, Bothell, WA · For Rent",
    description: DESCRIPTION,
    images: { url: OG_IMAGE, alt: OG_IMAGE_ALT },
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SingleFamilyResidence",
  name: "Kamboj@3203",
  description:
    "4 bed / 2.5 bath single-family home for rent in Bothell, WA.",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  numberOfRooms: 4,
  numberOfBathroomsTotal: 2.5,
  address: {
    "@type": "PostalAddress",
    streetAddress: "3203 172nd St SE",
    addressLocality: "Bothell",
    addressRegion: "WA",
    postalCode: "98012",
    addressCountry: "US",
  },
  offers: {
    "@type": "Offer",
    price: MONTHLY_RENT,
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: MONTHLY_RENT,
      priceCurrency: "USD",
      unitCode: "MON",
    },
    availability: "https://schema.org/InStock",
    availabilityStarts: AVAILABLE_ISO,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
