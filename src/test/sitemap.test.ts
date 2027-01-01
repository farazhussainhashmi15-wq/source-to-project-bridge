import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { SITE_URL } from "@/lib/site";
import { assertSitemapRouteDecisions, sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Karachi Business Growth sitemap", () => {
  it("includes the homepage and excludes private, sign-in and API URLs", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = sitemapStaticPaths(router);
    expect(paths).toEqual([
      "/",
      "/google-ads",
      "/meta-ads",
      "/seo-services",
      "/tiktok-ads",
      "/web-development",
      "/whatsapp-marketing",
    ]);

    const xml = sitemapXML(
      SITE_URL,
      paths.map((path) => ({ path })),
    );
    expect(xml.match(/<url>/g)).toHaveLength(paths.length);
    expect(xml).not.toContain("<lastmod>");
    for (const path of paths) {
      expect(xml).toContain(`<loc>${SITE_URL}${path}</loc>`);
    }
  });

  it("requires an explicit sitemap decision for every route", () => {
    expect(() => assertSitemapRouteDecisions([{ id: "/undecided", decision: undefined }])).toThrow(
      'Route /undecided must set staticData.sitemap to true, false, or "exclude-subtree"',
    );
    expect(() =>
      assertSitemapRouteDecisions([
        { id: "/", decision: true },
        { id: "/auth", decision: false },
        { id: "/_authenticated", decision: "exclude-subtree" },
      ]),
    ).not.toThrow();
  });

  it("uses the public origin and omits unverified lastmod dates", () => {
    const xml = sitemapXML(SITE_URL, [{ path: "/" }]);
    expect(xml).toContain(`<loc>${SITE_URL}/</loc>`);
    expect(xml).not.toContain("<lastmod>");
  });

  it("rejects external sitemap paths", () => {
    expect(() => sitemapXML(SITE_URL, [{ path: "//example.com" }])).toThrow(
      "Invalid sitemap path",
    );
  });
});