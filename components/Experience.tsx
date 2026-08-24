"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const { dict } = useLanguage();
  const { experience } = dict;

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="//experience"
          title={experience.title}
          subtitle={experience.subtitle}
        />

        <div className="space-y-14">
          {experience.entries.map((entry, entryIdx) => (
            <div key={entry.company}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3"
              >
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {entry.company}
                </h3>
                <span className="font-mono text-sm text-violet-300">{entry.period}</span>
              </motion.div>

              <ol className="relative ml-1 space-y-8 border-l border-white/10 pl-8">
                {entry.roles.map((role, roleIdx) => (
                  <motion.li
                    key={role.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: roleIdx * 0.08 }}
                    className="relative"
                  >
                    <span
                      className="absolute -left-[2.28rem] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-ink bg-gradient-to-br from-violet-400 to-cyan-400"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h4 className="font-semibold text-white">{role.title}</h4>
                      <span className="chip font-mono text-[11px] text-white/60">
                        {role.period}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {role.bullets.map((bullet, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm leading-relaxed text-white/65 sm:text-[15px]"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400/70" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </motion.li>
                ))}
              </ol>
              {entryIdx < experience.entries.length - 1 && <div className="mt-14" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
