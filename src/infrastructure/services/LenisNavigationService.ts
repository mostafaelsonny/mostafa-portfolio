import type {
  INavigationService,
  IScrollerTarget,
  ScrollOptions,
} from '@/domain';

export class LenisNavigationService implements INavigationService {
  private scroller: IScrollerTarget | null = null;

  attachScroller(scroller: IScrollerTarget | null): void {
    this.scroller = scroller;
  }

  scrollToSection(sectionId: string, options?: ScrollOptions): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const normalizedId = sectionId.replace(/^#/, '').trim();
    if (!normalizedId) {
      return;
    }

    const element = document.getElementById(normalizedId);
    if (!element) {
      return;
    }

    const offset = options?.offset ?? -80;

    if (this.scroller) {
      this.scroller.scrollTo(element, {
        immediate: options?.immediate ?? false,
        offset,
      });
      return;
    }

    const targetTop =
      element.getBoundingClientRect().top + window.scrollY + offset;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: options?.immediate ? 'auto' : 'smooth',
    });
  }

  scrollToTop(immediate: boolean = false): void {
    if (typeof window === 'undefined') {
      return;
    }

    if (this.scroller) {
      this.scroller.scrollTo(0, { immediate });
      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: immediate ? 'auto' : 'smooth',
    });
  }
}
