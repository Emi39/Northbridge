export type ProjectCategory = 'All' | 'Business Sites' | 'E-Commerce' | 'Web Apps';

export type ProjectTypeOption =
  | 'Landing Page'
  | 'Full Business Website'
  | 'Custom Web App / E-Commerce'
  | 'Website Redesign & Speed Audit';

export type BudgetRangeOption =
  | 'Under $3,000'
  | '$3,000 – $6,000'
  | '$6,000 – $12,000'
  | '$12,000+';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  clientType: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  resultHeadline: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  previewVariant?: 'alder-loom' | 'clearbook-portal';
  techStack: string[];
  challenge: string;
  solution: string;
  results: ProjectMetric[];
  liveUrlLabel: string;
  projectTypeSuggestion: ProjectTypeOption;
}

export interface ServiceTier {
  id: string;
  index: string;
  name: string;
  projectType: ProjectTypeOption;
  tagline: string;
  price: string;
  priceNote: string;
  timeline: string;
  featured?: boolean;
  deliverables: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface TechItem {
  name: string;
  role: string;
  category: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  outcome: string;
}

export interface InquiryFormValues {
  name: string;
  email: string;
  projectType: ProjectTypeOption;
  budget: BudgetRangeOption;
  details: string;
}

export type InquiryFormErrors = Partial<Record<keyof InquiryFormValues, string>>;

export interface TrustStat {
  value: string;
  label: string;
  context: string;
}
