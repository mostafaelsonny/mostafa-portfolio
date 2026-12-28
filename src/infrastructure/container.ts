import type { IPortfolioContainer } from '@/domain';
import { PROFILE_DATA } from './data/profile.data';
import { PROJECTS_DATA } from './data/projects.data';
import { CAPABILITY_MARQUEE_DATA, SKILL_GROUPS_DATA } from './data/skills.data';
import { StaticProfileRepository } from './repositories/StaticProfileRepository';
import { StaticProjectRepository } from './repositories/StaticProjectRepository';
import { StaticSkillRepository } from './repositories/StaticSkillRepository';
import { BrowserMotionPolicyReader } from './services/BrowserMotionPolicyReader';
import { BrowserWebGLDetector } from './services/BrowserWebGLDetector';
import { LenisNavigationService } from './services/LenisNavigationService';
import { LocalStorageThemeStorage } from './services/LocalStorageThemeStorage';
import { Web3FormsContactGateway } from './services/Web3FormsContactGateway';

export function createPortfolioContainer(): IPortfolioContainer {
  return {
    projectRepository: new StaticProjectRepository(PROJECTS_DATA),
    profileRepository: new StaticProfileRepository(PROFILE_DATA),
    skillRepository: new StaticSkillRepository(
      SKILL_GROUPS_DATA,
      CAPABILITY_MARQUEE_DATA,
    ),
    themeStorage: new LocalStorageThemeStorage(),
    motionPolicy: new BrowserMotionPolicyReader(),
    webglDetector: new BrowserWebGLDetector(),
    contactGateway: new Web3FormsContactGateway(),
    navigationService: new LenisNavigationService(),
  };
}

export const defaultContainer: IPortfolioContainer = createPortfolioContainer();
