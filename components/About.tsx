"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { dict } = useLanguage();
  const { about, education } = dict;

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="//about" title={about.title} />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-base leading-relaxed text-white/70 sm:text-lg"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="card-surface flex flex-col gap-4 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3l8 4v5c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V7l8-4z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-white">{education.title}</h3>
            </div>
            <ul className="space-y-4">
              {education.items.map((item) => (
                <li key={item.degree} className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                  <p className="font-medium text-white">{item.degree}</p>
                  <p className="mt-1 text-sm text-white/60">{item.school}</p>
                  <p className="mt-1 text-sm text-white/40">{item.period}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${education.viewCertificate}: ${item.degree}`}
                      className="focus-ring mt-1 inline-block rounded-md text-sm font-medium text-cyan-300 transition-colors hover:text-white"
                    >
                      {education.viewCertificate} →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
