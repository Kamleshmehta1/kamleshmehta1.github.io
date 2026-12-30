import type {
  CareerAvailability,
  CareerStatus,
  EmploymentType,
  ProfileData,
  WorkMode,
} from '../types/portfolio';

export const CAREER_STATUS_OPTIONS: Array<{
  id: CareerStatus;
  label: string;
  adminHint: string;
  defaultDescription: string;
  ctaLabel: string | null;
  dotClass: string;
  pillClass: string;
  cardBorderClass: string;
}> = [
  {
    id: 'actively_looking',
    label: 'Available for Hire',
    adminHint: 'Actively interviewing and ready for the right Senior role.',
    defaultDescription:
      'Available for Senior Frontend, React.js, TypeScript, and Full Stack engineering roles.',
    ctaLabel: "Let's Connect",
    dotClass: 'bg-emerald-500',
    pillClass: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-500',
    cardBorderClass: 'border-emerald-500/35',
  },
  {
    id: 'open',
    label: 'Open to Select Roles',
    adminHint: 'Not urgently searching, but open to compelling opportunities.',
    defaultDescription:
      'Open to select senior frontend, React/TypeScript architecture, and full-stack opportunities.',
    ctaLabel: "Let's Connect",
    dotClass: 'bg-accent',
    pillClass: 'border-accent/35 bg-accent/10 text-accent',
    cardBorderClass: 'border-accent/30',
  },
  {
    id: 'hiring',
    label: 'Hiring',
    adminHint: 'Looking to hire developers or collaborate with talent.',
    defaultDescription:
      'Currently connecting with frontend and full-stack engineers for team opportunities and collaboration.',
    ctaLabel: 'Discuss Roles',
    dotClass: 'bg-sky-500',
    pillClass: 'border-sky-500/35 bg-sky-500/10 text-sky-400',
    cardBorderClass: 'border-sky-500/30',
  },
  {
    id: 'not_looking',
    label: 'Not Looking',
    adminHint: 'Currently not exploring new opportunities.',
    defaultDescription:
      'Focused on current engineering work and not exploring new roles right now.',
    ctaLabel: null,
    dotClass: 'bg-zinc-400',
    pillClass: 'border-line bg-elevated text-muted',
    cardBorderClass: 'border-line',
  },
];

export const EMPLOYMENT_TYPE_OPTIONS: EmploymentType[] = [
  'Full-time',
  'Contract',
  'Freelance',
  'Internship',
];

export const WORK_MODE_OPTIONS: WorkMode[] = ['Remote', 'Hybrid', 'On-site'];

export const SUGGESTED_ROLES: string[] = [
  'Senior Frontend Engineer',
  'React Developer',
  'Full Stack Developer',
  'UI Architecture Lead',
  'TypeScript Engineer',
];

export const DEFAULT_AVAILABILITY: CareerAvailability = {
  status: 'actively_looking',
  visible: true,
  preferredRoles: [
    'Senior Frontend Engineer',
    'React Developer',
    'Full Stack Developer',
  ],
  employmentTypes: ['Full-time'],
  workModes: ['Remote', 'Hybrid', 'On-site'],
  preferredLocations: ['India'],
  description:
    'Available for Senior Frontend, React.js, TypeScript, and Full Stack engineering roles.',
  recruiterNote: '',
  updatedAt: '2026-12-30',
};

export function getStatusMeta(status: CareerStatus) {
  return CAREER_STATUS_OPTIONS.find((item) => item.id === status) || CAREER_STATUS_OPTIONS[1];
}

export function getCareerAvailability(profile: ProfileData): CareerAvailability {
  const raw = profile.availability;
  if (!raw) {
    return {
      ...DEFAULT_AVAILABILITY,
      status: profile.isAvailable ? 'open' : 'not_looking',
      visible: true,
    };
  }

  const validStatus = CAREER_STATUS_OPTIONS.some((o) => o.id === raw.status)
    ? raw.status
    : 'open';

  return {
    status: validStatus,
    visible: typeof raw.visible === 'boolean' ? raw.visible : true,
    preferredRoles:
      Array.isArray(raw.preferredRoles) && raw.preferredRoles.length > 0
        ? raw.preferredRoles
        : DEFAULT_AVAILABILITY.preferredRoles,
    employmentTypes:
      Array.isArray(raw.employmentTypes) && raw.employmentTypes.length > 0
        ? raw.employmentTypes
        : DEFAULT_AVAILABILITY.employmentTypes,
    workModes:
      Array.isArray(raw.workModes) && raw.workModes.length > 0
        ? raw.workModes
        : DEFAULT_AVAILABILITY.workModes,
    preferredLocations:
      Array.isArray(raw.preferredLocations) && raw.preferredLocations.length > 0
        ? raw.preferredLocations
        : DEFAULT_AVAILABILITY.preferredLocations,
    description:
      typeof raw.description === 'string' && raw.description.trim()
        ? raw.description
        : getStatusMeta(validStatus).defaultDescription,
    recruiterNote: typeof raw.recruiterNote === 'string' ? raw.recruiterNote : '',
    updatedAt:
      typeof raw.updatedAt === 'string' && raw.updatedAt.trim()
        ? raw.updatedAt
        : DEFAULT_AVAILABILITY.updatedAt,
  };
}
