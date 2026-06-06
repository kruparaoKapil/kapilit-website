"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { nav } from "../lib/site-data";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { label: "Products", children: nav.products },
  { label: "Services", children: nav.services },
  { href: "/careers", label: "Careers" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(null);
  const pathname = usePathname();

  // Pages other than the home page open with a dark navy hero, so the
  // un-scrolled navbar must render light (white) text + an inverted logo.
  const darkHero = pathname !== "/";
  // Light treatment = white text/logo. Active when over a dark hero AND not scrolled.
  const light = darkHero && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-navy-100 bg-white/85 py-2.5 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-4"
      }`}
    >
      <nav className="container-x flex items-center justify-between">
        <Link href="/" className="relative z-10 flex items-center">
          <Image
            src="/img/logo.png"
            alt="Kapil IT Solutions"
            width={150}
            height={50}
            priority
            className={`h-9 w-auto transition-all sm:h-10 ${
              light ? "brightness-0 invert" : ""
            }`}
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children && setMenuOpen(link.label)}
              onMouseLeave={() => link.children && setMenuOpen(null)}
            >
              {link.children ? (
                <button
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-brand ${
                    light ? "text-white" : "text-navy-700"
                  }`}
                >
                  {link.label}
                  <ChevronDown className="h-4 w-4" />
                </button>
              ) : (
                <Link
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-brand ${
                    light ? "text-white" : "text-navy-700"
                  }`}
                >
                  {link.label}
                </Link>
              )}

              <AnimatePresence>
                {link.children && menuOpen === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white p-2 shadow-card">
                      {link.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-navy-700 transition-colors hover:bg-navy-50 hover:text-brand"
                        >
                          {c.label}
                          <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <Link href="/contact" className="hidden lg:inline-flex btn-primary">
          Contact Sales
          <ArrowRight className="h-4 w-4" />
        </Link>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`relative z-10 rounded-full border p-2 transition-colors lg:hidden ${
            light
              ? "border-white/30 text-white"
              : "border-navy-200 text-navy"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-0 bg-white px-5 pb-10 pt-24 lg:hidden"
          >
            <div className="flex flex-col gap-2 overflow-y-auto">
              {links.map((link) =>
                link.children ? (
                  <div key={link.label} className="border-b border-navy-100 py-2">
                    <div className="px-2 py-2 text-xs font-bold uppercase tracking-wider text-brand">
                      {link.label}
                    </div>
                    {link.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-xl px-3 py-3 text-base font-medium text-navy-700"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-lg font-semibold text-navy"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-primary mt-4 w-full"
              >
                Contact Sales <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
