import PageHero from "../components/PageHero";
import LegalSection from "../components/LegalSection";

export const metadata = {
  title: "Privacy Policy",
  description: "How Kapil IT Solutions collects, uses and protects your personal information.",
};

const sections = [
  {
    heading: "1. Information We Collect",
    body: [
      "We collect information you voluntarily provide through our contact and enquiry forms — such as your name, email, company, phone number and message — so we can respond to your request.",
    ],
  },
  {
    heading: "2. How We Use Your Information",
    body: [
      "Your information is used solely to respond to enquiries, provide requested products and services, and improve our offerings. We do not sell your personal information to third parties.",
    ],
  },
  {
    heading: "3. Data Security",
    body: [
      "As an ISO 27001:2013 certified organization, we apply industry-standard administrative, technical and physical safeguards to protect your information against unauthorized access, alteration or disclosure.",
    ],
  },
  {
    heading: "4. Cookies",
    body: [
      "Our website may use cookies and similar technologies to enhance your browsing experience and analyze site usage. You can control cookies through your browser settings.",
    ],
  },
  {
    heading: "5. Your Rights",
    body: [
      "You may request access to, correction of, or deletion of your personal information at any time by contacting us.",
    ],
  },
  {
    heading: "6. Contact",
    body: [
      "For privacy-related questions or requests, please email us at info@kapilit.com.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Your privacy matters. Here's how we collect, use and protect your information."
        breadcrumb={[{ label: "Privacy Policy" }]}
      />
      <LegalSection sections={sections} />
    </>
  );
}
