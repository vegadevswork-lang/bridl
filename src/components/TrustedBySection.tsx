import { useEffect, useRef, useState } from 'react';

interface PartnerLogo {
  id: string;
  name: string;
  logo?: string;
  monogram: string;
}

const PARTNERS: PartnerLogo[] = [
  { id: 'prestige', name: 'Prestige Group', logo: '/assets/builders/prestige.svg', monogram: 'PR' },
  { id: 'godrej', name: 'Godrej Properties', logo: '/assets/builders/godrej.svg', monogram: 'GD' },
  { id: 'brigade', name: 'Brigade Group', logo: '/assets/builders/brigade.svg', monogram: 'BG' },
  { id: 'urbanrise', name: 'Urbanrise', logo: '/assets/builders/urbanrise.svg', monogram: 'UR' },
  { id: 'candeur', name: 'Candeur Developers', logo: '/assets/builders/candeur.png', monogram: 'CD' },
  { id: 'rajapushpa', name: 'Rajapushpa Properties', logo: '/assets/builders/rajapushpa.svg', monogram: 'RP' },
  { id: 'lodha', name: 'Lodha Group', logo: '/assets/builders/lodha.svg', monogram: 'LD' },
  { id: 'ramky', name: 'Ramky Estates', logo: '/assets/builders/ramky.svg', monogram: 'RM' },
  { id: 'auro-realty', name: 'Auro Realty', logo: '/assets/builders/auro.svg', monogram: 'AR' },
  { id: 'sas', name: 'SAS Infra', logo: '/assets/builders/sas.svg', monogram: 'SAS' },
  { id: 'cybercity', name: 'Cybercity Builders', logo: '/assets/builders/cybercity.svg', monogram: 'CC' },
  { id: 'bollineni', name: 'Bollineni Homes', logo: '/assets/builders/bollineni.svg', monogram: 'BL' },
  { id: 'ira', name: 'IRA Realty', logo: '/assets/builders/ira.svg', monogram: 'IRA' },
  { id: 'ghr', name: 'GHR Infra', logo: '/assets/builders/ghr.svg', monogram: 'GHR' },
  { id: 'dsr', name: 'DSR Builders', logo: '/assets/builders/dsr.svg', monogram: 'DSR' },
];

export function TrustedBySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const marqueePartners = [...PARTNERS, ...PARTNERS];

  return (
    <section
      ref={sectionRef}
      className="b360-trusted-section"
      data-visible={isVisible}
      id="trusted-by"
      aria-labelledby="trusted-by-heading"
    >
      <div className="b360-trusted-header">
        <div className="b360-heading-row">
          <span className="b360-heading-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3L19.5 6.5V12C19.5 16.5 16.2 20 12 21C7.8 20 4.5 16.5 4.5 12V6.5L12 3Z"
                stroke="#09090B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="#103492"
                strokeWidth="1.6"
                strokeDasharray="6 4"
                className="b360-hicon-orbit"
              />
              <circle cx="12" cy="12" r="1.6" fill="#103492" />
            </svg>
          </span>
          <h2 id="trusted-by-heading" className="b360-section-heading">
            Trusted By
          </h2>
        </div>
        <p className="b360-section-subtitle">
          Preferred real estate consultants for India&apos;s leading developers.
        </p>
      </div>

      <div className="b360-logo-marquee-viewport">
        <div className="b360-logo-marquee-track">
          {marqueePartners.map((partner, idx) => (
            <div
              key={`${partner.id}-${idx}`}
              className="b360-partner-pill"
              aria-hidden={idx >= PARTNERS.length}
            >
              <span className="b360-partner-badge">
                {partner.logo ? (
                  <img src={partner.logo} alt={partner.name} />
                ) : (
                  <span className="b360-partner-monogram">{partner.monogram}</span>
                )}
              </span>
              <span className="b360-partner-name">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
