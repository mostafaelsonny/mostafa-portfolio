import type {
  AdjacentProjects,
  IProjectRepository,
  Project,
  ProjectCategoryFilter,
} from '@/domain';

const FILTER_GROUPS: readonly ProjectCategoryFilter[] = [
  'All',
  'Full-Stack',
  'E-Commerce',
  'Interactive UI',
];

export class StaticProjectRepository implements IProjectRepository {
  private readonly projects: readonly Project[];

  constructor(projects: readonly Project[]) {
    this.projects = projects;
  }

  getAll(): readonly Project[] {
    return this.projects;
  }

  getFeatured(): Project | undefined {
    return this.projects.find((project) => project.featured) ?? this.projects[0];
  }

  getBySlug(slug: string): Project | undefined {
    return this.projects.find(
      (project) => project.slug === slug || project.id === slug,
    );
  }

  getByFilter(filter: ProjectCategoryFilter): readonly Project[] {
    if (filter === 'All') {
      return this.projects;
    }
    return this.projects.filter((project) => project.filterGroup === filter);
  }

  getAdjacent(slug: string): AdjacentProjects {
    const count = this.projects.length;
    if (count === 0) {
      return { prev: null, next: null };
    }

    const index = this.projects.findIndex(
      (project) => project.slug === slug || project.id === slug,
    );
    if (index === -1) {
      return { prev: null, next: null };
    }

    if (count === 1) {
      return { prev: null, next: null };
    }

    const prevIndex = (index - 1 + count) % count;
    const nextIndex = (index + 1) % count;

    return {
      prev: this.projects[prevIndex] ?? null,
      next: this.projects[nextIndex] ?? null,
    };
  }

  getFilterGroups(): readonly ProjectCategoryFilter[] {
    return FILTER_GROUPS;
  }
}
