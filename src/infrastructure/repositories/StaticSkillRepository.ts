import type {
  CapabilityMarqueeItem,
  ISkillRepository,
  SkillGroup,
} from '@/domain';

export class StaticSkillRepository implements ISkillRepository {
  private readonly skillGroups: readonly SkillGroup[];
  private readonly marqueeItems: readonly CapabilityMarqueeItem[];

  constructor(
    skillGroups: readonly SkillGroup[],
    marqueeItems: readonly CapabilityMarqueeItem[],
  ) {
    this.skillGroups = skillGroups;
    this.marqueeItems = marqueeItems;
  }

  getSkillGroups(): readonly SkillGroup[] {
    return this.skillGroups;
  }

  getMarqueeItems(): readonly CapabilityMarqueeItem[] {
    return this.marqueeItems;
  }
}
