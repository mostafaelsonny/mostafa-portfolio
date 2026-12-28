export type SkillDomainKey =
  | 'frontend'
  | 'motion-design'
  | 'backend'
  | 'data-cloud'
  | 'ai-tooling';

export interface SkillGroup {
  readonly id: SkillDomainKey;
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly skills: readonly string[];
}

export interface CapabilityMarqueeItem {
  readonly label: string;
  readonly category: SkillDomainKey;
}
