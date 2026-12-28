import type { Profile } from '../entities/profile';
import type { Project, ProjectCategoryFilter } from '../entities/project';
import type { CapabilityMarqueeItem, SkillGroup } from '../entities/skill';

export interface AdjacentProjects {
  readonly prev: Project | null;
  readonly next: Project | null;
}

export interface IProjectRepository {
  getAll(): readonly Project[];
  getFeatured(): Project | undefined;
  getBySlug(slug: string): Project | undefined;
  getByFilter(filter: ProjectCategoryFilter): readonly Project[];
  getAdjacent(slug: string): AdjacentProjects;
  getFilterGroups(): readonly ProjectCategoryFilter[];
}

export interface IProfileRepository {
  getProfile(): Profile;
}

export interface ISkillRepository {
  getSkillGroups(): readonly SkillGroup[];
  getMarqueeItems(): readonly CapabilityMarqueeItem[];
}
