import { useCallback, useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ExploreLifestyleSection } from './components/ExploreLifestyleSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { LocalitiesSection } from './components/LocalitiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustedBySection } from './components/TrustedBySection';
import { FooterSection } from './components/FooterSection';
import { ProjectsPage } from './components/ProjectsPage';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { AboutUsPage } from './components/AboutUsPage';
import { ServicesPage } from './components/ServicesPage';
import { ContactPage } from './components/ContactPage';
import { getProjectById } from './data/projects';

export function App() {
  const [locationUrl, setLocationUrl] = useState(() =>
    typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.search}`
      : '/',
  );

  const pathname = locationUrl.split('?')[0] || '/';
  const search = locationUrl.includes('?') ? `?${locationUrl.split('?')[1]}` : '';

  useEffect(() => {
    const onPopState = () => {
      setLocationUrl(`${window.location.pathname}${window.location.search}`);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (pathname === '/projects') {
      document.title = 'Projects in Hyderabad | Bridl360';
    } else if (pathname === '/about') {
      document.title = 'About Us | Bridl360 — Real Estate Consultants';
    } else if (pathname === '/services') {
      document.title = 'Services | Bridl360 — Real Estate Consultants';
    } else if (pathname === '/contact') {
      document.title = 'Contact Us | Bridl360 — Real Estate Consultants';
    } else if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '');
      const project = getProjectById(slug);
      document.title = project
        ? `${project.name} — ${project.locality} | Bridl360`
        : 'Property Details | Bridl360';
    } else {
      document.title = 'Bridl360 — Real Estate Consultants';
    }
  }, [pathname]);

  const navigate = useCallback((to: string) => {
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== to) {
      window.history.pushState({}, '', to);
      setLocationUrl(to);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (pathname === '/projects') {
    return <ProjectsPage search={search} onNavigate={navigate} />;
  }

  if (pathname === '/about') {
    return <AboutUsPage onNavigate={navigate} />;
  }

  if (pathname === '/services') {
    return <ServicesPage onNavigate={navigate} />;
  }

  if (pathname === '/contact') {
    return <ContactPage onNavigate={navigate} />;
  }

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '');
    return <ProjectDetailPage key={slug} projectId={slug} onNavigate={navigate} />;
  }

  return (
    <>
      <HeroSection onNavigate={navigate} />
      <ExploreLifestyleSection onNavigate={navigate} />
      <FeaturedProjectsSection onNavigate={navigate} />
      <WhyChooseSection />
      <LocalitiesSection />
      <TestimonialsSection />
      <TrustedBySection />
      <FooterSection />
    </>
  );
}

export default App;
