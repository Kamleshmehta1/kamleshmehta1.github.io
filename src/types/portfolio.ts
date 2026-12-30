export type AccentPreset = 'emerald' | 'cyan' | 'amber' | 'rose';

export type ProjectCategory =
  | 'Enterprise'
  | 'NPM Library'
  | 'NPM / SDK'
  | 'Fintech'
  | 'Data Viz'
  | 'IoT / Systems';

export type ProjectStatus = 'Production' | 'Published' | 'Enterprise' | 'Delivered' | 'Upcoming';

export type ProjectVisualType =
  | 'cfrs'
  | 'sfi'
  | 'lds'
  | 'ems'
  | 'scanner'
  | 'payment'
  | 'chart'
  | 'iot';

export interface StatItem {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export type CareerStatus = 'actively_looking' | 'open' | 'hiring' | 'not_looking';

export type EmploymentType = 'Full-time' | 'Contract' | 'Freelance' | 'Internship';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export interface CareerAvailability {
  status: CareerStatus;
  visible: boolean;
  preferredRoles: string[];
  employmentTypes: EmploymentType[];
  workModes: WorkMode[];
  preferredLocations: string[];
  description: string;
  recruiterNote: string;
  updatedAt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  company: string;
  period: string;
  summary: string;
  problem: string;
  contribution?: string;
  architecture: string;
  challenges?: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  tech: string[];
  featured: boolean;
  visible?: boolean;
  visualType: ProjectVisualType;
  previewImageUrl?: string;
  previewCaption?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  badge?: string;
  summary: string;
  highlights: string[];
  tech: string[];
  isCurrent?: boolean;
}

export interface SkillItem {
  name: string;
  level?: number;
  appliedIn: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  period: string;
  note?: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  rotatingRoles: string[];
  tagline: string;
  summary: string;
  location: string;
  timezone: string;
  availabilityText: string;
  isAvailable: boolean;
  availability?: CareerAvailability;
  email: string;
  phone: string;
  showPhone: boolean;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  leetcodeRepoUrl: string;
  leetcodeSolved: string;
  avatarUrl: string;
  resumePdfUrl: string;
  apiBaseUrl: string;
  formspreeEndpoint: string;
  accentPreset: AccentPreset;
  footerNote: string;
}

export interface GitHubConfig {
  enableLiveSync: boolean;
  curatedOnlyByDefault: boolean;
  featuredRepoNames: string[];
  hiddenRepoNames: string[];
}

export interface PortfolioData {
  schemaVersion: number;
  lastUpdated: string;
  profile: ProfileData;
  stats: StatItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  skillCategories: SkillCategory[];
  education: EducationItem[];
  githubConfig: GitHubConfig;
}

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  topics: string[];
}

export interface ToastMessage {
  id: number;
  text: string;
  variant: 'success' | 'info' | 'error';
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  emailSent: boolean;
  emailProvider: string;
  createdAt: string;
}
