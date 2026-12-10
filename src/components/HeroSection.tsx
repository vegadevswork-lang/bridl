import { VStack } from '@astryxdesign/core/VStack';
import { Navbar } from './Navbar';
import { ArchitecturalShowcase } from './ArchitecturalShowcase';

interface HeroSectionProps {
  onNavigate?: (path: string) => void;
}

const BUILDER_BADGES = [
  { id: 'prestige', name: 'Prestige Group', logo: '/assets/builders/prestige.svg' },
  { id: 'sobha', name: 'Sobha Limited', logo: '/assets/builders/sobha.svg' },
  { id: 'brigade', name: 'Brigade Group', logo: '/assets/builders/brigade.svg' },
  { id: 'godrej', name: 'Godrej Properties', logo: '/assets/builders/godrej.svg' },
  { id: 'dlf', name: 'DLF Limited', logo: '/assets/builders/dlf.svg' },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="b360-hero-root" id="top" aria-label="Bridl360 Hero">
      <div className="b360-arch-grid" aria-hidden="true" />

      <Navbar currentPath="/" onNavigate={onNavigate} />

      <div className="b360-hero-main">
        <VStack gap={6}>
          <h1 className="b360-headline">
            <span className="b360-headline-line">
              <span className="b360-headline-inner">Trusted Property</span>
            </span>
            <span className="b360-headline-line">
              <span className="b360-headline-inner">Consultants in</span>
            </span>
            <span className="b360-headline-line">
              <span className="b360-headline-inner">Hyderabad.</span>
            </span>
          </h1>

          <p className="b360-subheadline">
            Confused by too many agents and builder claims? We listen to what
            you need, pick RERA-approved flats, villas, and offices, and charge
            zero buyer brokerage.
          </p>

          <div className="b360-cta-row">
            <button
              type="button"
              className="b360-btn-primary"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/projects');
                } else {
                  const el = document.getElementById('featured-projects');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <span>See Hyderabad Homes</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              className="b360-btn-secondary"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/contact');
                } else {
                  const el = document.getElementById('why-bridl360');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <span>Book a Free Call</span>
            </button>
          </div>

          <div className="b360-builders-proof" aria-label="Authorized developer partners">
            <div className="b360-builder-stack">
              {BUILDER_BADGES.map((builder) => (
                <div
                  key={builder.id}
                  className="b360-builder-avatar"
                  title={builder.name}
                >
                  <img src={builder.logo} alt={builder.name} />
                </div>
              ))}
            </div>
            <p className="b360-builder-trust-text">
              Official channel partner for <strong>40+ top builders</strong> in Hyderabad
            </p>
          </div>
        </VStack>

        <ArchitecturalShowcase />
      </div>
    </section>
  );
}
