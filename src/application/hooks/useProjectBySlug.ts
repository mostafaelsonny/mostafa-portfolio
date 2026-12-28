import { useMemo } from 'react';
import type { Project } from '@/domain';
import { usePortfolioContainer } from '../context/PortfolioContext';

export interface ProjectDetailView {
  readonly project: Project | undefined;
  readonly prevProject: Project | null;
  readonly nextProject: Project | null;
}

export function useProjectBySlug(slug: string | undefined): ProjectDetailView {
  const { projectRepository } = usePortfolioContainer();

  return useMemo<ProjectDetailView>(() => {
    if (!slug) {
      return {
        project: undefined,
        prevProject: null,
        nextProject: null,
      };
    }

    const project = projectRepository.getBySlug(slug);
    if (!project) {
      return {
        project: undefined,
        prevProject: null,
        nextProject: null,
      };
    }

    const { prev, next } = projectRepository.getAdjacent(project.slug);

    return {
      project,
      prevProject: prev,
      nextProject: next,
    };
  }, [projectRepository, slug]);
}
