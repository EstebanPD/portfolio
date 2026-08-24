"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";

const accentByIndex = [
  "from-violet-500/20 to-transparent",
  "from-magenta-500/20 to-transparent",
  "from-cyan-500/20 to-transparent",
  "from-amber-400/20 to-transparent",
];

export default function Skills() {
  const { dict } = useLanguage();
  const { skills } = dict;

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading eyebrow="//skills" title={skills.title} subtitle={skills.subtitle} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className={`card-surface overflow-hidden rounded-2xl bg-gradient-to-b ${accentByIndex[i % 4]} p-5`}
            >
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white/90">
                {group.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
