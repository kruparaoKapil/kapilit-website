import { notFound } from "next/navigation";
import PageHero from "../../components/PageHero";
import CTA from "../../components/CTA";
import ProductDetail from "../../components/ProductDetail";
import { products } from "../../lib/site-data";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.category}`,
    description: product.description,
  };
}

export default function ProductPage({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title={product.name}
        subtitle={product.tagline}
        breadcrumb={[
          { label: "Products" },
          { label: product.name },
        ]}
      />
      <ProductDetail product={product} />
      <CTA
        title={`See ${product.name} in action`}
        subtitle="Book a personalized demo and discover how it transforms your operations."
      />
    </>
  );
}
