import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/ServicePage";
import { serviceHead, servicePages } from "@/lib/service-pages";

const config = servicePages.find((s) => s.slug === "/tiktok-ads")!;

export const Route = createFileRoute("/tiktok-ads")({
  staticData: { sitemap: true },
  head: () => serviceHead(config),
  component: TikTokAdsPage,
});

function TikTokAdsPage() {
  return <ServicePage config={config} />;
}
