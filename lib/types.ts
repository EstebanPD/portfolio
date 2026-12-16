export type Locale = "es" | "en";

export interface ExperienceRole {
  title: string;
  period: string;
  bullets: string[];
}

export interface ExperienceEntry {
  company: string;
  period: string;
  roles: ExperienceRole[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  url?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  placeholder: boolean;
  accent: "violet" | "magenta" | "cyan" | "amber";
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    about: string;
    experience: string;
    skills: string;
    projects: string;
    contact: string;
    resumeCta: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  experience: {
    title: string;
    subtitle: string;
    entries: ExperienceEntry[];
  };
  skills: {
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  education: {
    title: string;
    items: EducationItem[];
    viewCertificate: string;
  };
  projects: {
    title: string;
    subtitle: string;
    placeholderNote: string;
    items: Project[];
    viewCode: string;
    viewDemo: string;
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
    linkedinLabel: string;
    githubLabel: string;
    ctaButton: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
  };
}
