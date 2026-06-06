import PageHero from "../components/PageHero";
import CareersContent from "./CareersContent";

export const metadata = {
  title: "Careers",
  description:
    "Build your career at Kapil IT Solutions. Explore open roles in software sales, cloud engineering and full-stack .NET development.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Grow your career with us"
        subtitle="We commit, you grow — and that applies to our team too. Explore current openings across India."
        breadcrumb={[{ label: "Careers" }]}
      />
      <CareersContent />
    </>
  );
}
