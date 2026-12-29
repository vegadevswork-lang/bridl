import { useCallback, useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ExploreLifestyleSection } from './components/ExploreLifestyleSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { LocalitiesSection } from './components/LocalitiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustedBySection } from './components/TrustedBySection';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { ProjectsPage } from './components/ProjectsPage';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { AboutUsPage } from './components/AboutUsPage';
import { ServicesPage } from './components/ServicesPage';
import { ContactPage } from './components/ContactPage';
import { EMICalculatorPage } from './components/EMICalculatorPage';
import { EmiTeaserSection } from './components/EmiTeaserSection';
import { BuyerPlaybookPage } from './components/BuyerPlaybookPage';
import { AddPropertyPage } from './components/AddPropertyPage';
import { ChatWidget } from './components/ChatWidget';
import { getRouteMeta } from './lib/seo';
import { trackLeadEvent, trackPageView } from './lib/analytics';

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath = '/' }: AppProps) {
  const [locationUrl, setLocationUrl] = useState(() =>
    typeof window !== 'undefined'
      ? `${window.location.pathname}${window.location.search}`
      : initialPath,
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
    const meta = getRouteMeta(pathname);
    document.title = meta.title;

    const setMeta = (attr: 'name' | 'property', key: string, val: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', meta.canonical);
    setMeta('property', 'og:image', meta.ogImage);
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', meta.canonical);

    trackPageView(pathname);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        trackLeadEvent('call_click', { href });
      } else if (href.includes('wa.me')) {
        trackLeadEvent('whatsapp_click', { href });
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const navigate = useCallback((to: string) => {
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== to) {
      window.history.pushState({}, '', to);
      setLocationUrl(to);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    if (pathname === '/projects') {
      return <ProjectsPage search={search} onNavigate={navigate} />;
    }

    if (pathname === '/about') {
      return <AboutUsPage onNavigate={navigate} />;
    }

    if (pathname === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }

    if (pathname === '/emi-calculator') {
      return <EMICalculatorPage onNavigate={navigate} />;
    }

    if (pathname === '/playbook') {
      return <BuyerPlaybookPage onNavigate={navigate} />;
    }

    if (pathname === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }

    if (pathname === '/add-property') {
      return <AddPropertyPage onNavigate={navigate} />;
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
        <EmiTeaserSection onNavigate={navigate} />
        <TestimonialsSection />
        <TrustedBySection />
        <FaqSection onNavigate={navigate} />
        <FooterSection />
      </>
    );
  };

  return (
    <>
      {renderPage()}
      <ChatWidget currentPath={pathname} onNavigate={navigate} />
    </>
  );
}

export default App;
