export type ProjectCategoryFilter =
  | 'All'
  | 'Full-Stack'
  | 'E-Commerce'
  | 'Interactive UI';

export type ProjectFilterGroup = Exclude<ProjectCategoryFilter, 'All'>;

export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
}

export interface ArchitectureHighlight {
  readonly title: string;
  readonly description: string;
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly tagline: string;
  readonly category: string;
  readonly filterGroup: ProjectFilterGroup;
  readonly year: string;
  readonly featured: boolean;
  readonly role: string;
  readonly summary: string;
  readonly overview: string;
  readonly problem: string;
  readonly solution: string;
  readonly architecture: string;
  readonly architectureHighlights: readonly ArchitectureHighlight[];
  readonly features: readonly string[];
  readonly deliverables: readonly string[];
  readonly challenges: readonly string[];
  readonly learnings: readonly string[];
  readonly techStack: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly liveUrl: string;
  readonly repoUrl: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly previewVideo?: string;
}
