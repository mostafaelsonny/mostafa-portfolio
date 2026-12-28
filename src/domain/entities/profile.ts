export type SocialPlatform = 'github' | 'linkedin' | 'whatsapp' | 'email';

export interface SocialLink {
  readonly platform: SocialPlatform;
  readonly label: string;
  readonly href: string;
  readonly handle: string;
}

export interface ProofPoint {
  readonly value: string;
  readonly label: string;
  readonly detail?: string;
}

export interface ProcessStep {
  readonly index: string;
  readonly title: string;
  readonly summary: string;
}

export interface EngineeringPrinciple {
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

export interface ContactDetails {
  readonly email: string;
  readonly phone: string;
  readonly location: string;
  readonly coordinates?: string;
  readonly timezone: string;
  readonly availabilityLabel: string;
  readonly isAvailable: boolean;
}

export interface EducationItem {
  readonly institution: string;
  readonly location: string;
  readonly degree: string;
  readonly period?: string;
  readonly expectedGraduation?: string;
  readonly coursework: readonly string[];
}

export interface ExperienceItem {
  readonly role: string;
  readonly organization: string;
  readonly context?: string;
  readonly period: string;
  readonly summary: string;
  readonly highlights: readonly string[];
}

export interface CertificationItem {
  readonly title: string;
  readonly issuer: string;
  readonly year: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly summary?: string;
  readonly highlights: readonly string[];
  readonly certificateUrl?: string;
  /** @deprecated Prefer `highlights`. */
  readonly skills?: readonly string[];
  /** @deprecated Prefer `certificateUrl`. */
  readonly credentialUrl?: string;
}

export interface LeadershipHighlight {
  readonly title: string;
  readonly description: string;
  readonly teamsCount?: number;
  /** @deprecated Prefer `description` and optional `teamsCount`. */
  readonly metric?: string;
  /** @deprecated Prefer `description`. */
  readonly summary?: string;
}

export interface Profile {
  readonly fullName: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly displayName: string;
  readonly monogram: string;
  readonly role: string;
  readonly eyebrow: string;
  readonly heroHeadline: readonly [string, string];
  readonly heroSummary: string;
  readonly aboutHeadline: readonly [string, string];
  readonly bio: string;
  readonly quote: string;
  readonly quoteCaption: string;
  readonly cvUrl: string;
  readonly contact: ContactDetails;
  readonly proofPoints: readonly ProofPoint[];
  readonly processSteps: readonly ProcessStep[];
  readonly principles: readonly EngineeringPrinciple[];
  readonly education: readonly EducationItem[];
  readonly experience: readonly ExperienceItem[];
  readonly certifications: readonly CertificationItem[];
  readonly leadership: readonly LeadershipHighlight[];
  readonly socials: readonly SocialLink[];
}
