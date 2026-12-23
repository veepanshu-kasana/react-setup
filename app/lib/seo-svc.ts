import { SITE } from "../site";
import type { SvcPage } from "../services/content";

/** Meta tags + JSON-LD for a Google Ads service landing page. */
export function svcMeta(page: SvcPage) {
  const pageUrl = `${SITE.url}${page.path}`;
  const ogImage = `${SITE.url}${page.seo.ogImage}`;
  const { title, description } = page.seo;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE.mainSite}/#organization`,
        name: SITE.brand,
        url: SITE.mainSite,
        telephone: SITE.phoneE164,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.address.street,
          addressLocality: SITE.address.city,
          addressRegion: SITE.address.region,
          postalCode: SITE.address.postalCode,
          addressCountry: SITE.address.country,
        },
        areaServed: ["Greater Noida", "Noida", "Delhi", "Delhi NCR"].map((name) => ({ "@type": "City", name })),
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: page.name,
        serviceType: page.seo.serviceType,
        description,
        provider: { "@id": `${SITE.mainSite}/#organization` },
        areaServed: ["Greater Noida", "Noida", "Delhi", "Delhi NCR"].map((name) => ({ "@type": "City", name })),
        url: pageUrl,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
    { tagName: "link", rel: "canonical", href: pageUrl },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "en_IN" },
    { property: "og:site_name", content: SITE.brand },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: pageUrl },
    { property: "og:image", content: ogImage },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { "script:ld+json": jsonLd },
  ];
}
