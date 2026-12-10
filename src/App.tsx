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
import { ChatWidget } from './components/ChatWidget';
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
    let title = 'Property Consultants in Hyderabad | Bridl360';
    let description =
      'Looking for trusted property consultants in Hyderabad? Bridl360 helps you buy RERA-approved flats, villas, and offices with zero buyer brokerage. Call today.';

    if (pathname === '/projects') {
      title = 'Buy Flats & Villas in Hyderabad | Bridl360';
      description =
        'Browse RERA-approved flats, villas, and commercial spaces in Hyderabad. Compare prices, check floor plans, and book a free site visit with zero brokerage.';
    } else if (pathname === '/about') {
      title = 'Real Estate Channel Partner Hyderabad | Bridl360';
      description =
        'Bridl360 is a RERA-registered real estate channel partner in Hyderabad. Meet our team, see how we guide buyers step by step, and visit our Kukatpally office.';
    } else if (pathname === '/services') {
      title = 'Real Estate Services in Hyderabad | Bridl360';
      description =
        'From buying advice and home loans to NRI support, interiors, and registration, explore our real estate services in Hyderabad. Book a free call today.';
    } else if (pathname === '/emi-calculator') {
      title = 'Home Loan EMI Calculator Hyderabad | Bridl360';
      description =
        'Use our free home loan EMI calculator to plan your monthly budget, compare bank rates, and see how extra payments save you money. Try it now.';
    } else if (pathname === '/playbook') {
      title = 'Hyderabad Home Buying Guide & Jargon | Bridl360';
      description =
        'Read our simple Hyderabad home buying guide. Learn carpet area vs super built-up, RERA checks, and hidden costs in plain words before you pay any token.';
    } else if (pathname === '/contact') {
      title = 'Contact Bridl360 Hyderabad | Book Free Visit';
      description =
        'Contact Bridl360 Hyderabad for honest property advice and site visits. Visit our Kukatpally office, call 9966696961, or send a message on WhatsApp.';
    } else if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '');
      const project = getProjectById(slug);
      if (project) {
        title = `${project.name} in ${project.locality} | Bridl360`.slice(0, 60);
        description = `Explore ${project.name} in ${project.locality}, Hyderabad. Check ${project.specs}, pricing from ${project.priceLabel}, and book a free site visit with zero brokerage.`.slice(0, 155);
      } else {
        title = 'Property Details in Hyderabad | Bridl360';
      }
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [pathname]);

  useEffect(() => {
    const schemaId = 'b360-localbusiness-schema';
    if (document.getElementById(schemaId)) return;
    const script = document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: 'Bridl360',
      url: 'https://bridl360.in',
      telephone: '+91-9966696961',
      email: 'connect@bridl360.in',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          '303, JNTU Rd, beside Nexus Mall, Kukatpally Housing Board Colony, K P H B Phase 6, Kukatpally',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        postalCode: '500085',
        addressCountry: 'IN',
      },
      openingHours: 'Mo-Su 09:30-18:00',
      areaServed: 'Hyderabad',
    });
    document.head.appendChild(script);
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
