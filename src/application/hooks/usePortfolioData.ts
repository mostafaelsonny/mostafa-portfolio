import { useCallback, useMemo } from 'react';
import type {
  CapabilityMarqueeItem,
  Profile,
  Project,
  ProjectCategoryFilter,
  SkillGroup,
} from '@/domain';
import { usePortfolioContainer } from '../context/PortfolioContext';

export interface PortfolioDataView {
  readonly profile: Profile;
  readonly projects: readonly Project[];
  readonly featuredProject: Project | undefined;
  readonly skillGroups: readonly SkillGroup[];
  readonly marqueeItems: readonly CapabilityMarqueeItem[];
  readonly filterGroups: readonly ProjectCategoryFilter[];
  readonly getProjectsByFilter: (
    filter: ProjectCategoryFilter,
  ) => readonly Project[];
}

export function usePortfolioData(): PortfolioDataView {
  const { profileRepository, projectRepository, skillRepository } =
    usePortfolioContainer();

  const getProjectsByFilter = useCallback(
    (filter: ProjectCategoryFilter): readonly Project[] =>
      projectRepository.getByFilter(filter),
    [projectRepository],
  );

  return useMemo<PortfolioDataView>(
    () => ({
      profile: profileRepository.getProfile(),
      projects: projectRepository.getAll(),
      featuredProject: projectRepository.getFeatured(),
      skillGroups: skillRepository.getSkillGroups(),
      marqueeItems: skillRepository.getMarqueeItems(),
      filterGroups: projectRepository.getFilterGroups(),
      getProjectsByFilter,
    }),
    [profileRepository, projectRepository, skillRepository, getProjectsByFilter],
  );
}
