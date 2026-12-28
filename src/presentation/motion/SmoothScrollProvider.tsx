import { useEffect, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { domMax, LazyMotion, MotionConfig } from 'motion/react';
import { useMotionPolicy, useNavigation } from '@/application';
import type { IScrollerTarget, ScrollOptions } from '@/domain';

gsap.registerPlugin(ScrollTrigger);

export interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const navigation = useNavigation();

  useEffect(() => {
    if (prefersReducedMotion) {
      navigation.attachScroller(null);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const scrollerAdapter: IScrollerTarget = {
      scrollTo(target: string | number | HTMLElement, options?: ScrollOptions) {
        lenis.scrollTo(target, {
          immediate: options?.immediate ?? false,
          offset: options?.offset ?? 0,
        });
      },
    };

    navigation.attachScroller(scrollerAdapter);

    return () => {
      navigation.attachScroller(null);
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
    };
  }, [prefersReducedMotion, navigation]);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>{children}</LazyMotion>
    </MotionConfig>
  );
}
