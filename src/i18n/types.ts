export type Locale = 'en' | 'fr';

export interface NavItem {
  href: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Job {
  company: string;
  location: string;
  role: string;
  dates: string;
  summary: string;
  bullets: string[];
}

export interface CaseStudy {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  role: string;
  period: string;
  stack: string[];
  problem: string;
  work: string[];
  outcome: string;
}

export interface SiteContent {
  locale: Locale;
  htmlLang: string;
  meta: {
    title: string;
    description: string;
  };
  skip: string;
  nav: {
    work: string;
    experience: string;
    resume: string;
    contact: string;
    menu: string;
    close: string;
    language: string;
    languageSwitch: string;
  };
  hero: {
    kicker: string;
    name: string;
    title: string;
    lead: string;
    location: string;
    primaryCta: string;
    secondaryCta: string;
  };
  facts: {
    title: string;
    items: { label: string; value: string }[];
  };
  about: {
    title: string;
    paragraphs: string[];
  };
  skills: {
    title: string;
    intro: string;
    groups: SkillGroup[];
  };
  work: {
    title: string;
    intro: string;
    viewAll: string;
    read: string;
    studies: CaseStudy[];
  };
  experience: {
    title: string;
    intro: string;
    jobs: Job[];
  };
  education: {
    title: string;
    items: { title: string; detail: string }[];
  };
  community: {
    title: string;
    role: string;
    detail: string;
  };
  contact: {
    title: string;
    intro: string;
    linkedin: string;
    github: string;
    reply: string;
    formTitle: string;
    name: string;
    email: string;
    company: string;
    message: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    unavailable: string;
    required: string;
    invalidEmail: string;
  };
  resume: {
    title: string;
    intro: string;
    print: string;
    languages: string;
  };
  footer: {
    note: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
  paths: {
    home: string;
    work: string;
    experience: string;
    resume: string;
    contact: string;
  };
}
