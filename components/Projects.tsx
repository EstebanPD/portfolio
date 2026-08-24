"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import SectionHeading from "./SectionHeading";
import type { Project } from "@/lib/types";

const accentClasses: Record<Project["accent"], string> = {
  violet:
    "from-violet-500/25 via-violet-500/5 to-transparent group-hover:border-violet-400/50",
  magenta:
    "from-magenta-500/25 via-magenta-500/5 to-transparent group-hover:border-magenta-400/50",
  cyan: "from-cyan-500/25 via-cyan-500/5 to-transparent group-hover:border-cyan-400/50",
  amber:
    "from-amber-400/25 via-amber-400/5 to-transparent group-hover:border-amber-400/50",
};

export default function Projects() {
  const { dict } = useLanguage();
  const { projects } = dict;

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          eyebrow="//projects"
          title={projects.title}
          subtitle={projects.subtitle}
        />

        {/* <div className="mb-10 flex items-start gap-3 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4 text-sm text-amber-200/90">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M12 9v4m0 4h.01M10.3 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L14.7 3.86a2 2 0 00-3.4 0z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p>{projects.placeholderNote}</p>
        </div> */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {projects.items.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b p-6 transition-colors duration-300 ${accentClasses[project.accent]}`}
            >
              {project.placeholder && (
                <span className="absolute right-4 top-4 chip border-white/20 text-[10px] uppercase tracking-wide text-white/50">
                  Demo
                </span>
              )}

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 17l-5-5 5-5M15 7l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip text-[11px]">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-4 text-sm font-medium">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 rounded-md text-white/75 transition-colors hover:text-white"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55v-1.94c-3.17.7-3.84-1.5-3.84-1.5-.52-1.3-1.27-1.66-1.27-1.66-1.04-.7.08-.69.08-.69 1.14.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.53-.29-5.19-1.27-5.19-5.63 0-1.24.44-2.26 1.18-3.05-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.16a10.9 10.9 0 015.73 0c2.19-1.47 3.15-1.16 3.15-1.16.62 1.58.23 2.75.11 3.04.74.79 1.18 1.81 1.18 3.05 0 4.37-2.67 5.34-5.21 5.62.41.36.77 1.06.77 2.14v3.17c0 .3.21.66.79.55A11.53 11.53 0 0023 11.52C23 5.24 18.27.5 12 .5z" />
                    </svg>
                    {projects.viewCode}
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 rounded-md text-white/75 transition-colors hover:text-white"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M14 3h7v7m0-7L10 14M5 5h4v0H5v14h14v-4"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {projects.viewDemo}
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
