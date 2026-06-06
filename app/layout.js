import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import CursorGlow from "./components/CursorGlow";
import ScrollBackground from "./components/ScrollBackground";
import { company, socials } from "./lib/site-data";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-opensans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://kapilit.com"),
  title: {
    default:
      "Kapil IT Solutions — Software Development Company in India | ERP, Mobile, BFSI & Chit Fund Software",
    template: "%s | Kapil IT Solutions",
  },
  description:
    "Kapil IT Solutions is a CMMI Level 3, ISO-certified software development company in Hyderabad, India. We build custom software, ERP, mobile apps, core banking (Finsta), chit fund software (EasyCHIT) and construction management (Hexabuild). We Commit, You Grow.",
  keywords: [
    "software development company India",
    "software company in Hyderabad",
    "custom software development",
    "ERP software development company",
    "mobile app development company",
    "chit fund software",
    "EasyCHIT chit fund software",
    "core banking software",
    "NBFC software",
    "BFSI software solutions",
    "Finsta core banking",
    "construction management software",
    "Hexabuild",
    "digital marketing services",
    "database administration services",
    "Kapil IT Solutions",
  ],
  authors: [{ name: "Kapil IT Solutions" }],
  creator: "Kapil IT Solutions",
  publisher: "Kapil IT Solutions",
  category: "Information Technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kapil IT Solutions — We Commit, You Grow",
    description:
      "CMMI Level 3, ISO-certified software development company in India. Enterprise software, ERP, mobile apps and industry products for BFSI, chit funds and construction.",
    url: "https://kapilit.com",
    siteName: "Kapil IT Solutions",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/img/logo.png",
        width: 1200,
        height: 630,
        alt: "Kapil IT Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kapil IT Solutions — Software Development Company in India",
    description:
      "Custom software, ERP, mobile apps, core banking, chit fund & construction software. We Commit, You Grow.",
    site: "@Kapilitsolution",
    images: ["/img/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/img/logo.png",
    apple: "/img/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://kapilit.com/#organization",
      name: "Kapil IT Solutions",
      url: "https://kapilit.com",
      logo: "https://kapilit.com/img/logo.png",
      description:
        "CMMI Level 3, ISO 9001 & ISO 27001 certified software development company in India. Custom software, ERP, mobile apps, core banking, chit fund and construction management software.",
      email: company.email,
      telephone: company.phone,
      slogan: company.tagline,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kapil Towers, Financial District, Nanakramguda",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500032",
        addressCountry: "IN",
      },
      sameAs: socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": "https://kapilit.com/#website",
      url: "https://kapilit.com",
      name: "Kapil IT Solutions",
      publisher: { "@id": "https://kapilit.com/#organization" },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollBackground />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
