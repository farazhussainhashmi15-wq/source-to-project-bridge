import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/components/LandingPage";
import { SITE_URL } from "@/lib/site";

const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export function homePageHead() {
  return {
    meta: [
      { title: "Karachi Business Growth — Ads, SEO & WhatsApp AI" },
      {
        name: "description",
        content:
          "Meta, TikTok & Google ads, Google Maps SEO, websites and WhatsApp AI funnels for Karachi businesses.",
      },

      // Open Graph Metadata (Facebook, WhatsApp, LinkedIn previews)
      { property: "og:title", content: "Karachi Business Growth — Ads, SEO & WhatsApp AI" },
      {
        property: "og:description",
        content:
          "Digital marketing that scales Karachi brands: ads, local SEO, websites and WhatsApp automation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },

      // Twitter Card Metadata
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Karachi Business Growth — Ads, SEO & WhatsApp AI" },
      {
        name: "twitter:description",
        content:
          "Digital marketing that scales Karachi brands: ads, local SEO, websites and WhatsApp automation.",
      },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Karachi Business Growth",
          image: OG_IMAGE_URL,
          description:
            "Meta, TikTok & Google ads, Google Maps SEO, websites and WhatsApp AI funnels for Karachi businesses.",
          url: `${SITE_URL}/`,
          telephone: "+923142763051",
          email: "karachibussinessgrowth@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Gulshan-e-Maymar",
            addressRegion: "Karachi",
            addressCountry: "PK",
          },
          areaServed: { "@type": "City", name: "Karachi" },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+923142763051",
            contactType: "customer service",
            availableLanguage: ["English", "Urdu"],
          },
        }),
      },
    ],
  };
}

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: homePageHead,
  component: LandingPage,
});
