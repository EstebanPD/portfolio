"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/content";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const { dict } = useLanguage();
  const { contact } = dict;

  const items = [
    {
      label: contact.emailLabel,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: (
        <path
          d="M3 6l9 6 9-6M3 6h18v12H3V6z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
    },
    {
      label: contact.phoneLabel,
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
      icon: (
        <path
          d="M4 5c0 8.28 6.72 15 15 15l3-4-6-3-1.5 2A11.5 11.5 0 018.5 8.5L10.5 7 7.5 1 4 5z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
    },
    {
      label: contact.linkedinLabel,
      value: "linkedin.com/in/esteban-pinilla-delgado",
      href: siteConfig.linkedinUrl,
      icon: (
        <path
          d="M4 4h16v16H4V4zM8 10v6M8 8v.01M12 16v-3.5c0-1.5 1-2.5 2.5-2.5S17 11 17 12.5V16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ),
    },
    {
      label: contact.githubLabel,
      value: "github.com/EstebanPD",
      href: siteConfig.githubUrl,
      icon: (
        <path
          d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55v-1.94c-3.17.7-3.84-1.5-3.84-1.5-.52-1.3-1.27-1.66-1.27-1.66-1.04-.7.08-.69.08-.69 1.14.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.18-3.05-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.16a10.9 10.9 0 015.73 0c2.19-1.47 3.15-1.16 3.15-1.16.62 1.58.23 2.75.11 3.04.74.79 1.18 1.81 1.18 3.05 0 4.37-2.67 5.34-5.21 5.62.41.36.77 1.06.77 2.14v3.17c0 .3.21.66.79.55A11.53 11.53 0 0023 11.52C23 5.24 18.27.5 12 .5z"
          fill="currentColor"
        />
      ),
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="//contact" title={contact.title} subtitle={contact.subtitle} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="focus-ring card-surface group flex min-w-0 items-center gap-4 rounded-xl p-4 transition-colors hover:border-violet-400/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {item.icon}
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wide text-white/40">
                  {item.label}
                </span>
                <span className="block truncate text-sm font-medium text-white/90">
                  {item.value}
                </span>
              </span>
            </a>
          ))}
        </motion.div>

        <div className="mt-10 flex justify-center">
          <a
            href={`mailto:${siteConfig.email}`}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-[length:200%_auto] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-[background-position] duration-500 hover:bg-[position:100%_0]"
          >
            {contact.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
