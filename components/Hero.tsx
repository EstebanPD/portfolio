"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { dict } = useLanguage();
  const { hero } = dict;

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24"
    >
      <div className="section-container grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip mb-6 font-mono text-violet-300"
          >
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            {hero.eyebrow}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {hero.name.split(" ").slice(0, 1)}{" "}
            <span className="text-gradient">
              {hero.name.split(" ").slice(1).join(" ")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 font-mono text-sm text-cyan-300 sm:text-base"
          >
            {hero.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 max-w-xl text-lg text-white/70"
          >
            {hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="focus-ring group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 bg-[length:200%_auto] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-[background-position] duration-500 hover:bg-[position:100%_0]"
            >
              {hero.ctaPrimary}
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/10"
            >
              {hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-14 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs text-white/50 sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md items-center justify-center lg:flex"
        >
          <div className="absolute inset-0 animate-spin-slow rounded-[2.5rem] border border-dashed border-white/10" />
          <div className="card-surface flex h-4/5 w-4/5 flex-col justify-between rounded-[2rem] p-6 shadow-2xl shadow-black/40 animate-float">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-magenta-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-cyan-400/80" />
            </div>
            <pre className="overflow-hidden font-mono text-[11px] leading-relaxed text-white/70 sm:text-xs">
              {`const dev = {
  name: "Esteban Pinilla",
  stack: ["React", "Next.js",
    "Node.js", "NestJS",
    "TypeScript"],
  years: 8,
};`}
            </pre>
            <div className="flex items-center justify-between text-xs text-white/40">
              <span className="font-mono">portfolio.tsx</span>
              <span className="chip">TypeScript</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-hero-glow"
      />
    </section>
  );
}
