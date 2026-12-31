import { describe, expect, it } from "vitest";
import { serviceHead, servicePages } from "@/lib/service-pages";
import { SITE_URL } from "@/lib/site";
import { homePageHead } from "@/routes/index";

describe("public SEO metadata", () => {
  it("uses one homepage URL for canonical, Open Graph and structured data", () => {
    const head = homePageHead();
    const homepageUrl = `${SITE_URL}/`;
    const structuredData = JSON.parse(head.scripts[0].children) as { url: string; image: string };

    expect(head.links).toContainEqual({ rel: "canonical", href: homepageUrl });
    expect(head.meta).toContainEqual({ property: "og:url", content: homepageUrl });
    expect(structuredData).toMatchObject({ url: homepageUrl, image: `${SITE_URL}/og-image.jpg` });
  });

  it.each(servicePages)("uses one canonical URL across metadata for $slug", (page) => {
    const head = serviceHead(page);
    const pageUrl = `${SITE_URL}${page.slug}`;
    const structuredData = head.scripts
      .map(
        (script) =>
          JSON.parse(script.children) as {
            "@type": string;
            url?: string;
            provider?: { url?: string };
          },
      )
      .find((schema) => schema["@type"] === "Service");

    expect(head.links).toContainEqual({ rel: "canonical", href: pageUrl });
    expect(head.meta).toContainEqual({ property: "og:url", content: pageUrl });
    expect(structuredData).toMatchObject({ url: pageUrl, provider: { url: `${SITE_URL}/` } });
  });
});
