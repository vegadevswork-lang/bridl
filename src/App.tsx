import { HeroSection } from './components/HeroSection';
import { ExploreLifestyleSection } from './components/ExploreLifestyleSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { LocalitiesSection } from './components/LocalitiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustedBySection } from './components/TrustedBySection';
import { FooterSection } from './components/FooterSection';

export function App() {
  return (
    <>
      <HeroSection />
      <ExploreLifestyleSection />
      <FeaturedProjectsSection />
      <WhyChooseSection />
      <LocalitiesSection />
      <TestimonialsSection />
      <TrustedBySection />
      <FooterSection />
    </>
  );
}

export default App;
