import PageHero from "../components/PageHero";
import LegalSection from "../components/LegalSection";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Kapil IT Solutions website and services.",
};

const sections = [
  {
    heading: "1. Acceptance of Terms",
    body: [
      "By accessing and using the Kapil IT Solutions website, you accept and agree to be bound by these terms and conditions. If you do not agree, please discontinue use of the site.",
    ],
  },
  {
    heading: "2. Use of the Website",
    body: [
      "The content on this website is provided for general information about our products and services. You agree to use the website lawfully and not to misuse, disrupt, or attempt to gain unauthorized access to any part of it.",
    ],
  },
  {
    heading: "3. Intellectual Property",
    body: [
      "All content, trademarks, logos, product names (including EasyCHIT, Finsta and Hexabuild) and software are the property of Kapil IT Solutions and the Kapil Group, and are protected by applicable laws. No content may be reproduced without prior written consent.",
    ],
  },
  {
    heading: "4. Products & Services",
    body: [
      "Descriptions of products and services are indicative. Specific deliverables, timelines and pricing are governed by the individual agreement signed between you and Kapil IT Solutions.",
    ],
  },
  {
    heading: "5. Limitation of Liability",
    body: [
      "Kapil IT Solutions shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website. Information is provided on an 'as is' basis without warranties of any kind.",
    ],
  },
  {
    heading: "6. Contact",
    body: [
      "For any questions regarding these terms, please contact us at info@kapilit.com.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="Please read these terms carefully before using our website and services."
        breadcrumb={[{ label: "Terms & Conditions" }]}
      />
      <LegalSection sections={sections} />
    </>
  );
}
