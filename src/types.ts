export type ThemeMode = 'light' | 'dark';

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  year: string;
  tagline: string;
  categories: string[];
  summary: string;
  details: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  visualType?: 'photo' | 'dashboard' | 'pipeline';
  githubUrl?: string;
  interactiveMode?: 'teardowns' | 'sensors';
  gallery?: { src: string; label: string }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
}

export interface MarqueeCardItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  metric: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  summary: string;
}
