import Hero from "./components/Hero";
import ProductShowcase from "./components/ProductShowcase";
import AISection from "./components/AISection";
import {
  ServicesSection,
  IndustriesSection,
  ProcessSection,
  TestimonialsSection,
  CTASection,
} from "./components/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <AISection />
      <ServicesSection />
      <IndustriesSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
