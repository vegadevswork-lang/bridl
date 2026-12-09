import { useEffect, useRef, useState } from 'react';
import { BlueSectionBackdrop } from './BlueSectionBackdrop';

interface ExploreLifestyleSectionProps {
  onNavigate?: (path: string) => void;
}

interface LifestyleCard {
  id: 'new-projects' | 'apartments' | 'villas' | 'commercial';
  title: string;
  microLabel: string;
  tag: string;
  targetUrl: string;
  image: string;
  imageAlt: string;
}

const LIFESTYLE_CARDS: LifestyleCard[] = [
  {
    id: 'new-projects',
    title: 'New Projects',
    microLabel: 'Priority Allotment',
    tag: 'Pre-Launch',
    targetUrl: '/projects?status=New%20Launch',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Contemporary newly launched architectural development',
  },
  {
    id: 'apartments',
    title: 'Residential Apartments',
    microLabel: 'Skyline Living',
    tag: 'High-Rise',
    targetUrl: '/projects?type=apartments',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Modern residential apartment towers',
  },
  {
    id: 'villas',
    title: 'Villas',
    microLabel: 'Private Enclaves',
    tag: 'Gated Enclaves',
    targetUrl: '/projects?type=villas',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Luxury courtyard villa with pool',
  },
  {
    id: 'commercial',
    title: 'Commercial Spaces',
    microLabel: 'Institutional Assets',
    tag: 'Grade-A',
    targetUrl: '/projects?type=commercial',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Modern glass commercial office building',
  },
];

function LifestyleMicroSvg({ type }: { type: LifestyleCard['id'] }) {
  if (type === 'new-projects') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#F0F5FF" />
        {/* Rising skyline bars */}
        <rect x="8" y="19" width="4.5" height="9" rx="1.5" fill="#93C5FD" className="b360-ls-bar b360-ls-b1" />
        <rect x="15.5" y="13" width="4.5" height="15" rx="1.5" fill="#103492" className="b360-ls-bar b360-ls-b2" />
        <rect x="23" y="9" width="4.5" height="19" rx="1.5" fill="#09090B" className="b360-ls-bar b360-ls-b3" />
        {/* Launch beacon */}
        <circle cx="25.25" cy="7" r="2.2" fill="#103492" className="b360-ls-beacon" />
      </svg>
    );
  }

  if (type === 'apartments') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#F0F5FF" />
        <rect x="10" y="7" width="16" height="22" rx="2.5" stroke="#09090B" strokeWidth="1.6" fill="#FFFFFF" />
        {/* Shimmering apartment windows */}
        <rect x="13.5" y="10.5" width="3.5" height="3" rx="0.8" fill="#103492" className="b360-ls-win b360-ls-w1" />
        <rect x="19" y="10.5" width="3.5" height="3" rx="0.8" fill="#93C5FD" className="b360-ls-win b360-ls-w2" />
        <rect x="13.5" y="15.5" width="3.5" height="3" rx="0.8" fill="#93C5FD" className="b360-ls-win b360-ls-w3" />
        <rect x="19" y="15.5" width="3.5" height="3" rx="0.8" fill="#103492" className="b360-ls-win b360-ls-w1" />
        <rect x="13.5" y="20.5" width="3.5" height="3" rx="0.8" fill="#103492" className="b360-ls-win b360-ls-w2" />
        <rect x="19" y="20.5" width="3.5" height="3" rx="0.8" fill="#93C5FD" className="b360-ls-win b360-ls-w3" />
      </svg>
    );
  }

  if (type === 'villas') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#F0F5FF" />
        {/* Cantilevered villa roof & pavilion */}
        <path d="M7 15.5L18 9L29 15.5" stroke="#09090B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="10.5" y="15.5" width="15" height="8" rx="1" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.4" />
        <rect x="15.5" y="18" width="5" height="5.5" fill="#103492" />
        {/* Animated reflecting pool ripples */}
        <path d="M9 26.5C12 25.2 15 27.8 18 26.5C21 25.2 24 27.8 27 26.5" stroke="#103492" strokeWidth="1.5" strokeLinecap="round" className="b360-ls-ripple" />
      </svg>
    );
  }

  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#F0F5FF" />
      {/* Commercial glass tower + upward yield pulse */}
      <rect x="10" y="8" width="16" height="20" rx="2" fill="#103492" />
      <line x1="15" y1="8" x2="15" y2="28" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="21" y1="8" x2="21" y2="28" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="10" y1="14" x2="26" y2="14" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
      <line x1="10" y1="20" x2="26" y2="20" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
      {/* Animated glass sheen */}
      <rect x="10" y="8" width="5" height="20" fill="#FFFFFF" fillOpacity="0.28" className="b360-ls-sheen" />
    </svg>
  );
}

export function ExploreLifestyleSection({
  onNavigate,
}: ExploreLifestyleSectionProps) {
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

  return (
    <section
      ref={sectionRef}
      className="b360-lifestyle-section"
      data-visible={isVisible}
      id="lifestyle"
      aria-labelledby="lifestyle-heading"
    >
      <BlueSectionBackdrop variant="floorplan" />
      <div className="b360-lifestyle-header">
        <div className="b360-heading-row">
          <span className="b360-heading-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect
                x="3"
                y="3"
                width="8"
                height="8"
                rx="2"
                stroke="#09090B"
                strokeWidth="1.8"
              />
              <rect
                x="13"
                y="3"
                width="8"
                height="8"
                rx="2"
                stroke="#103492"
                strokeWidth="1.8"
                className="b360-hicon-fade"
              />
              <rect
                x="3"
                y="13"
                width="8"
                height="8"
                rx="2"
                stroke="#103492"
                strokeWidth="1.8"
                className="b360-hicon-fade b360-hicon-d1"
              />
              <path
                d="M17 13.5L20.5 17L17 20.5L13.5 17L17 13.5Z"
                fill="#103492"
                className="b360-hicon-spin"
              />
            </svg>
          </span>
          <h2 id="lifestyle-heading" className="b360-section-heading">
            Explore by Lifestyle
          </h2>
        </div>
        <p className="b360-section-subtitle">
          Spaces tailored to how you live and invest.
        </p>
      </div>

      <div className="b360-lifestyle-grid">
        {LIFESTYLE_CARDS.map((card) => (
          <a
            key={card.id}
            href={card.targetUrl}
            className="b360-lifestyle-card"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(card.targetUrl);
              }
            }}
          >
            <div className="b360-lifestyle-media">
              <img src={card.image} alt={card.imageAlt} loading="lazy" />
              <span className="b360-lifestyle-tag">{card.tag}</span>
            </div>

            <div className="b360-lifestyle-body">
              <div className="b360-lifestyle-left">
                <LifestyleMicroSvg type={card.id} />
                <div className="b360-lifestyle-text">
                  <h3 className="b360-lifestyle-card-title">{card.title}</h3>
                  <span className="b360-lifestyle-micro">{card.microLabel}</span>
                </div>
              </div>

              <span className="b360-lifestyle-arrow" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>

            <span className="b360-lifestyle-accent-line" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
