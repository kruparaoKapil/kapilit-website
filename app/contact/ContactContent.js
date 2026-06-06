"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";
import { company } from "../lib/site-data";
import { Reveal, StaggerGroup, fadeUp } from "../components/motion";

const fields = [
  { name: "name", label: "Full name", type: "text", required: true },
  { name: "email", label: "Work email", type: "email", required: true },
  { name: "company", label: "Company", type: "text", required: false },
  { name: "phone", label: "Phone", type: "tel", required: false },
];

export default function ContactContent() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  function validate() {
    const e = {};
    if (!values.name.trim()) e.name = "Please enter your name";
    if (!values.email.trim()) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      e.email = "Please enter a valid email";
    if (!values.message.trim()) e.message = "Please tell us how we can help";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onChange(e) {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    if (errors[e.target.name])
      setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    // Compose a mailto so the form genuinely works without a backend.
    const body = `Name: ${values.name}%0D%0AEmail: ${values.email}%0D%0ACompany: ${values.company}%0D%0APhone: ${values.phone}%0D%0A%0D%0A${values.message}`;
    const href = `mailto:${company.email}?subject=Enquiry from ${encodeURIComponent(
      values.name
    )}&body=${body}`;
    setTimeout(() => {
      window.location.href = href;
      setStatus("sent");
    }, 700);
  }

  const contactItems = [
    {
      icon: MapPin,
      label: "Visit us",
      value: company.address,
      href: "https://maps.google.com/?q=Kapil+Towers+Financial+District+Nanakramguda+Hyderabad",
    },
    {
      icon: Mail,
      label: "Email us",
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: Phone,
      label: "Call us",
      value: company.phone,
      href: `tel:${company.phoneHref}`,
    },
  ];

  return (
    <section className="relative bg-white/75 py-24 backdrop-blur-[2px]">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Info */}
        <StaggerGroup className="space-y-5">
          <Reveal variants={fadeUp} as="h2" className="font-heading text-3xl font-bold text-navy">
            Let&apos;s build your tomorrow
          </Reveal>
          <Reveal variants={fadeUp} as="p" className="text-navy-500">
            Tell us about your project and our experts will get back to you. We
            help you unleash your true potential.
          </Reveal>

          {contactItems.map((c) => (
            <Reveal key={c.label} variants={fadeUp}>
              <a
                href={c.href}
                target={c.label === "Visit us" ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-navy-400">
                    {c.label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-navy-700">
                    {c.value}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </StaggerGroup>

        {/* Form */}
        <Reveal variants={fadeUp}>
          <div className="relative rounded-3xl border border-navy-100 bg-white p-8 shadow-card">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="h-16 w-16 text-brand" />
                  <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
                    Thank you!
                  </h3>
                  <p className="mt-2 max-w-sm text-navy-500">
                    Your email client should now open with your message ready to
                    send to {company.email}. We&apos;ll be in touch shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    {fields.map((f) => (
                      <div key={f.name}>
                        <label
                          htmlFor={f.name}
                          className="mb-1.5 block text-sm font-semibold text-navy-700"
                        >
                          {f.label}
                          {f.required && <span className="text-brand"> *</span>}
                        </label>
                        <input
                          id={f.name}
                          name={f.name}
                          type={f.type}
                          value={values[f.name]}
                          onChange={onChange}
                          className={`w-full rounded-xl border bg-navy-50/40 px-4 py-3 text-sm text-navy outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20 ${
                            errors[f.name]
                              ? "border-brand"
                              : "border-navy-200"
                          }`}
                        />
                        {errors[f.name] && (
                          <p className="mt-1 text-xs font-medium text-brand">
                            {errors[f.name]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-semibold text-navy-700"
                    >
                      How can we help?<span className="text-brand"> *</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={onChange}
                      className={`w-full rounded-xl border bg-navy-50/40 px-4 py-3 text-sm text-navy outline-none transition-all focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20 ${
                        errors.message ? "border-brand" : "border-navy-200"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-brand">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary w-full disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send Message <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
