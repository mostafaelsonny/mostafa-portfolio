import type { IProfileRepository, Profile } from '@/domain';

export class StaticProfileRepository implements IProfileRepository {
  private readonly profile: Profile;

  constructor(profile: Profile) {
    this.profile = profile;
  }

  getProfile(): Profile {
    return this.profile;
  }
}
