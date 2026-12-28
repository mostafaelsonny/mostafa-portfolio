import type { WebGLCapability } from '../value-objects/motion';
import type { ThemeMode } from '../value-objects/theme';
import type {
  IProfileRepository,
  IProjectRepository,
  ISkillRepository,
} from './repositories';

export interface IThemeStorage {
  read(): ThemeMode | null;
  write(mode: ThemeMode): void;
  getSystemPreference(): ThemeMode;
}

export interface IMotionPolicyReader {
  prefersReducedMotion(): boolean;
  subscribe(listener: (reduced: boolean) => void): () => void;
}

export interface IWebGLDetector {
  detect(): WebGLCapability;
}

export interface ContactPayload {
  readonly name: string;
  readonly email: string;
  readonly message: string;
}

export interface ContactResult {
  readonly ok: boolean;
  readonly errorMessage?: string;
}

export interface IContactGateway {
  submit(payload: ContactPayload, signal?: AbortSignal): Promise<ContactResult>;
}

export interface ScrollOptions {
  readonly immediate?: boolean;
  readonly offset?: number;
}

export interface IScrollerTarget {
  scrollTo(target: string | number | HTMLElement, options?: ScrollOptions): void;
}

export interface INavigationService {
  scrollToSection(sectionId: string, options?: ScrollOptions): void;
  scrollToTop(immediate?: boolean): void;
  attachScroller(scroller: IScrollerTarget | null): void;
}

export interface IPortfolioContainer {
  readonly projectRepository: IProjectRepository;
  readonly profileRepository: IProfileRepository;
  readonly skillRepository: ISkillRepository;
  readonly themeStorage: IThemeStorage;
  readonly motionPolicy: IMotionPolicyReader;
  readonly webglDetector: IWebGLDetector;
  readonly contactGateway: IContactGateway;
  readonly navigationService: INavigationService;
}
