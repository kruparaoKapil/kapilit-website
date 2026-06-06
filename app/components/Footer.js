import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import { company, products, services, socials } from "../lib/site-data";

const socialIcons = {
  linkedin: Linkedin,
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-navy-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(229,50,45,0.18),transparent)]" />
      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="inline-flex rounded-xl bg-white p-3">
              <Image
                src="/img/logo.png"
                alt="Kapil IT Solutions"
                width={150}
                height={50}
                className="h-9 w-auto"
              />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-200">
              {company.tagline}. We are intent to help you unleash your true
              potential — because we know what it takes to grow a business.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-navy-100 transition-all hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Products
            </h4>
            <ul className="space-y-3 text-sm">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-navy-200 transition-colors hover:text-brand-300"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-navy-200 transition-colors hover:text-brand-300"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Get in touch
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" />
                <span className="text-navy-200">{company.address}</span>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-3 text-navy-200 transition-colors hover:text-brand-300"
                >
                  <Mail className="h-5 w-5 shrink-0 text-brand-400" />
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="flex items-center gap-3 text-navy-200 transition-colors hover:text-brand-300"
                >
                  <Phone className="h-5 w-5 shrink-0 text-brand-400" />
                  {company.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-navy-300 sm:flex-row">
          <p>{company.copyright}</p>
          <div className="flex gap-6">
            <Link href="/terms" className="transition-colors hover:text-brand-300">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-brand-300">
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 transition-colors hover:text-brand-300"
            >
              Contact <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
