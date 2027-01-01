import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/ServicePage";
import { serviceHead, servicePages } from "@/lib/service-pages";

const config = servicePages.find((s) => s.slug === "/meta-ads")!;

export const Route = createFileRoute("/meta-ads")({
  staticData: { sitemap: true },
  head: () => serviceHead(config),
  component: MetaAdsPage,
});

function MetaAdsPage() {
  return <ServicePage config={config} />;
}
