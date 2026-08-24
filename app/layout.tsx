import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/content";

// Self-hosted fonts via @fontsource: the actual font files ship inside
// node_modules and are bundled at build time, so there is zero runtime
// request to a third-party font host (faster, nothing extra to trust,
// works offline). Only the weights actually used are imported.
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Esteban Pinilla Delgado | Full Stack Developer — React & Next.js",
    template: "%s | Esteban Pinilla Delgado",
  },
  description:
    "Desarrollador Full Stack con +7 años de experiencia en React, Next.js, Node.js y TypeScript. Arquitecturas frontend escalables, SEO técnico y liderazgo de equipos.",
  keywords: [
    "Esteban Pinilla",
    "Desarrollador Full Stack",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "SEO técnico",
    "Portafolio desarrollador",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  applicationName: `${siteConfig.name} — Portfolio`,
  category: "technology",
  alternates: {
    canonical: siteConfig.url,
    languages: {
      es: siteConfig.url,
      en: siteConfig.url,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    alternateLocale: "en_US",
    url: siteConfig.url,
    siteName: `${siteConfig.name} — Portfolio`,
    title: "Esteban Pinilla Delgado | Full Stack Developer — React & Next.js",
    description:
      "Desarrollador Full Stack con +7 años de experiencia en React, Next.js, Node.js y TypeScript.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Esteban Pinilla Delgado | Full Stack Developer",
    description:
      "Desarrollador Full Stack con +7 años de experiencia en React, Next.js, Node.js y TypeScript.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0a0a12",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: "Full Stack Developer",
  email: `mailto:${siteConfig.email}`,
  telephone: siteConfig.phone,
  sameAs: [siteConfig.linkedinUrl, siteConfig.githubUrl],
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "GraphQL",
    "SEO técnico",
    "Web Performance",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Magneto",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "CO",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className="bg-ink"
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ink font-body antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
