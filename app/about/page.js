import PageHero from "../components/PageHero";
import CTA from "../components/CTA";
import AboutContent from "./AboutContent";

export const metadata = {
  title: "About Us",
  description:
    "Kapil IT Solutions — a CMMI Level 3, ISO 9001 & ISO 27001 certified, NASSCOM member and part of the Kapil Group (35+ companies). We Commit, You Grow.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kapil IT"
        title="Your trust drives our persistence"
        subtitle="A CMMI Level 3, ISO-certified, NASSCOM-member technology company — and a key constituent of the Kapil Group conglomerate of 35+ companies."
        breadcrumb={[{ label: "About" }]}
      />
      <AboutContent />
      <CTA />
    </>
  );
}
