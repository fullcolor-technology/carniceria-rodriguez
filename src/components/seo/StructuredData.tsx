import { BUSINESS, SITE } from "@/utils/constants";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "GroceryStore",
  "@id": `${SITE.url}/#carniceria`,
  name: SITE.name,
  legalName: BUSINESS.legalName,
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}${SITE.ogImage}`,
  logo: `${SITE.url}/logo.webp`,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  foundingDate: String(BUSINESS.foundingYear),
  priceRange: "$$",
  currenciesAccepted: "MXN",
  paymentAccepted: "Efectivo",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.locality,
    addressRegion: BUSINESS.address.region,
    addressCountry: BUSINESS.address.country,
  },
  areaServed: {
    "@type": "City",
    name: "Tonalá, Jalisco",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:00",
      closes: "16:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Carne de res y cerdo",
    itemListElement: [
      "Bistec de res",
      "Chuleta y cortes con hueso",
      "Pulpa y pierna de res",
      "Cortes para asar",
      "Cocido y chambarete",
      "Carne molida y carne para guisar",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name },
    })),
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: "es-MX",
  publisher: { "@id": `${SITE.url}/#carniceria` },
};

export const StructuredData = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify([localBusiness, website]),
    }}
  />
);
