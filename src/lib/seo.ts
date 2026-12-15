import type { Metadata } from "next";
import { BUSINESS, CONFIRMED_SERVICE_AREAS, FaqItem } from "./business-data";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  return "https://raithu-mithra-borewells.sudhakarch1133.workers.dev";
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/images/hero-rig.jpg",
}: BuildMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const imageUrl = ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`;

  return {
    title,
    description,
    keywords: [
      "Raithu Mithra Borewells",
      "Borewell Drilling Service",
      "Borewell Drilling Contractors",
      "Agricultural Borewell Drilling",
      "Residential Borewell Drilling",
      "Borewell Drilling in Tarigoppula",
      "Borewell Drilling in Warangal",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: `${BUSINESS.name} (${BUSINESS.teluguName})`,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 675,
          alt: `${BUSINESS.name} — Borewell Drilling Services in Warangal & Nearby Areas`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function getLocalBusinessSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#localbusiness`,
    name: BUSINESS.name,
    alternateName: BUSINESS.teluguName,
    url: siteUrl,
    telephone: `+91-${BUSINESS.phone}`,
    image: `${siteUrl}/images/hero-rig.jpg`,
    description:
      "Borewell drilling contractor in Tarigoppula, Warangal, Telangana providing agricultural, residential, deep, DTH, and compressor borewell drilling services.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      name: BUSINESS.contactPerson,
      telephone: `+91-${BUSINESS.phone}`,
      areaServed: "IN",
      availableLanguage: ["English", "Telugu"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Main Road, Tarigoppula",
      addressLocality: "Warangal",
      addressRegion: "Telangana",
      postalCode: BUSINESS.postalCode,
      addressCountry: "IN",
    },
    areaServed: CONFIRMED_SERVICE_AREAS.map((area) => ({
      "@type": "Place",
      name: `${area.name} (${area.teluguName}), Telangana`,
    })),
  };
}

export function getServiceSchema(
  serviceName: string,
  description: string,
  path: string
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: serviceName,
    name: serviceName,
    description,
    url: `${siteUrl}${path}`,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      telephone: `+91-${BUSINESS.phone}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Near Main Road, Tarigoppula",
        addressLocality: "Warangal",
        addressRegion: "Telangana",
        postalCode: BUSINESS.postalCode,
        addressCountry: "IN",
      },
    },
    areaServed: CONFIRMED_SERVICE_AREAS.map((area) => area.name),
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
