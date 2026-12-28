import { useEffect, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { useMotionPolicy, useNavigation } from '@/application';
import { DURATION, EASE } from './tokens';

gsap.registerPlugin(ScrollTrigger);

export interface PageTransitionProps {
  children: ReactNode;
  routeKey: string;
}

export function PageTransition({ children, routeKey }: PageTransitionProps) {
  const { prefersReducedMotion } = useMotionPolicy();
  const navigation = useNavigation();

  useEffect(() => {
    navigation.scrollToTop(true);
    const frameId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frameId);
  }, [routeKey, navigation]);

  if (prefersReducedMotion) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        navigation.scrollToTop(true);
        ScrollTrigger.refresh();
      }}
    >
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{
          duration: DURATION.page,
          ease: EASE.expoOut,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
