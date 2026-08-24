"use client";

import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/content";

export default function Footer() {
  const { dict } = useLanguage();
  const { footer } = dict;
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="section-container flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-base font-bold text-white">
            {siteConfig.name.split(" ")[0]} <span className="text-gradient">{siteConfig.name.split(" ").slice(1).join(" ")}</span>
          </p>
          <p className="mt-1 text-sm text-white/50">{footer.tagline}</p>
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-end">
          <a
            href="#home"
            className="focus-ring text-sm font-medium text-white/60 transition-colors hover:text-white"
          >
            ↑ {footer.backToTop}
          </a>
          <p className="text-xs text-white/40">
            © {year} {siteConfig.name}. {footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
