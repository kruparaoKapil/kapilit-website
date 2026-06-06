import { notFound } from "next/navigation";
import PageHero from "../../components/PageHero";
import CTA from "../../components/CTA";
import ServiceDetail from "../../components/ServiceDetail";
import { services } from "../../lib/site-data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.description,
  };
}

export default function ServicePage({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={service.name}
        subtitle={service.short}
        breadcrumb={[{ label: "Services" }, { label: service.name }]}
      />
      <ServiceDetail service={service} />
      <CTA />
    </>
  );
}
