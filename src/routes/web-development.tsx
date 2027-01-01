import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "@/components/ServicePage";
import { serviceHead, servicePages } from "@/lib/service-pages";

const config = servicePages.find((s) => s.slug === "/web-development")!;

export const Route = createFileRoute("/web-development")({
  staticData: { sitemap: true },
  head: () => serviceHead(config),
  component: WebDevelopmentPage,
});

function WebDevelopmentPage() {
  return <ServicePage config={config} />;
}
