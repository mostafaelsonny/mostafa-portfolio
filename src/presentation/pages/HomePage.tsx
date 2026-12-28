import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigation, usePortfolioData } from '@/application';
import {
  AboutSection,
  CapabilitiesSection,
  ContactSection,
  HeroSection,
  SelectedWorksSection,
} from '@/presentation/sections';

export function HomePage() {
  const { profile } = usePortfolioData();
  const navigation = useNavigation();
  const location = useLocation();

  useEffect(() => {
    document.title = `${profile.displayName} — ${profile.role}`;
  }, [profile.displayName, profile.role]);

  useEffect(() => {
    const hashTarget = location.hash.replace(/^#/, '');
    if (hashTarget) {
      const frame = window.requestAnimationFrame(() => {
        navigation.scrollToSection(hashTarget, { offset: -88 });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    navigation.scrollToTop(true);
    return undefined;
  }, [location.hash, navigation]);

  return (
    <>
      <HeroSection />
      <SelectedWorksSection />
      <AboutSection />
      <CapabilitiesSection />
      <ContactSection />
    </>
  );
}
