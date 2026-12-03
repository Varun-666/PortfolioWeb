export type ProjectCategory = 'AI / ML' | 'Full-Stack' | 'Mobile & Systems';

export type VisualDiagramType = 'image' | 'cdp-waterfall' | 'rag-vector';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  period: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  metrics: ProjectMetric[];
  githubUrl: string;
  liveUrl?: string;
  visualType: VisualDiagramType;
  imageUrl?: string;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
    codeSnippet?: string;
  }[];
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  url?: string;
  location: string;
  period: string;
  type: 'work' | 'leadership';
  bullets: string[];
}

export interface OrganizationItem {
  id: string;
  name: string;
  role: string;
  description: string;
  url: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProfileInfo {
  name: string;
  headline: string;
  roleTitle: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  cvPath: string;
  heroImageUrl: string;
  availabilityNote: string;
}

export interface PortfolioData {
  profile: ProfileInfo;
  kpis: {
    label: string;
    value: string;
    detail: string;
  }[];
  projects: ProjectItem[];
  blogPosts: BlogPost[];
  experiences: ExperienceItem[];
  organizations: OrganizationItem[];
  education: EducationItem[];
  skillGroups: SkillGroup[];
  certifications: string[];
  languages: { name: string; proficiency: string }[];
}
