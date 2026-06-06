import PageHero from "../components/PageHero";
import ContactContent from "./ContactContent";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Kapil IT Solutions — Kapil Towers, Financial District, Nanakramguda, Hyderabad. Email info@kapilit.com or call +91 040 4949 3300.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our experts"
        subtitle="Regardless of the IT products or services you're looking for, we're ready to deliver the best to you."
        breadcrumb={[{ label: "Contact" }]}
      />
      <ContactContent />
    </>
  );
}
