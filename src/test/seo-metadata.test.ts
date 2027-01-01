import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { serviceHead, servicePages } from "@/lib/service-pages";
import { SITE_URL } from "@/lib/site";
import { homePageHead } from "@/routes/index";

describe("public SEO metadata", () => {
  it("uses the verified production origin without a trailing slash", () => {
    expect(SITE_URL).toBe("https://source-to-project-bridge.vercel.app");
    expect(SITE_URL).not.toMatch(/\/$/);
  });

  it("uses one homepage URL for canonical, Open Graph and structured data", () => {
    const head = homePageHead();
    const homepageUrl = `${SITE_URL}/`;
    const imageUrl = `${SITE_URL}/og-image.jpg`;
    const structuredData = JSON.parse(head.scripts[0].children) as { url: string; image: string };

    expect(head.links).toContainEqual({ rel: "canonical", href: homepageUrl });
    expect(head.meta).toContainEqual({ property: "og:url", content: homepageUrl });
    expect(head.meta).toContainEqual({ property: "og:image", content: imageUrl });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: imageUrl });
    expect(structuredData).toMatchObject({ url: homepageUrl, image: imageUrl });
  });

  it.each(servicePages)("uses one canonical URL across metadata for $slug", (page) => {
    const head = serviceHead(page);
    const pageUrl = `${SITE_URL}${page.slug}`;
    const imageUrl = `${SITE_URL}/og-image.jpg`;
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
    expect(head.meta).toContainEqual({ property: "og:image", content: imageUrl });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: imageUrl });
    expect(structuredData).toMatchObject({ url: pageUrl, provider: { url: `${SITE_URL}/` } });
  });

  it("points robots.txt to the sitemap on the production origin", () => {
    const robots = readFileSync(new URL("../../public/robots.txt", import.meta.url), "utf8");

    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });
});
