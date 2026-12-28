export type {
  CertificationItem,
  ContactDetails,
  EducationItem,
  EngineeringPrinciple,
  ExperienceItem,
  LeadershipHighlight,
  ProcessStep,
  Profile,
  ProofPoint,
  SocialLink,
  SocialPlatform,
} from './entities/profile';

export type {
  ArchitectureHighlight,
  Project,
  ProjectCategoryFilter,
  ProjectFilterGroup,
  ProjectMetric,
} from './entities/project';

export type {
  CapabilityMarqueeItem,
  SkillDomainKey,
  SkillGroup,
} from './entities/skill';

export {
  DEFAULT_THEME_MODE,
  THEME_STORAGE_KEY,
  isThemeMode,
} from './value-objects/theme';
export type { ThemeMode } from './value-objects/theme';

export type {
  MotionTier,
  WebGLCapability,
  WebGLQualityTier,
} from './value-objects/motion';

export type {
  AdjacentProjects,
  ContactPayload,
  ContactResult,
  IContactGateway,
  IMotionPolicyReader,
  INavigationService,
  IPortfolioContainer,
  IProfileRepository,
  IProjectRepository,
  IScrollerTarget,
  ISkillRepository,
  IThemeStorage,
  IWebGLDetector,
  ScrollOptions,
} from './ports';
