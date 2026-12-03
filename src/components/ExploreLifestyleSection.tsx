import { useEffect, useRef, useState } from 'react';
import { BlueSectionBackdrop } from './BlueSectionBackdrop';

interface LifestyleCard {
  id: string;
  title: string;
  tag: string;
  image: string;
  imageAlt: string;
}

const LIFESTYLE_CARDS: LifestyleCard[] = [
  {
    id: 'new-projects',
    title: 'New Projects',
    tag: 'Pre-Launch',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Contemporary newly launched architectural development',
  },
  {
    id: 'apartments',
    title: 'Residential Apartments',
    tag: 'High-Rise',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Modern residential apartment towers',
  },
  {
    id: 'villas',
    title: 'Villas',
    tag: 'Gated Enclaves',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Luxury courtyard villa with pool',
  },
  {
    id: 'commercial',
    title: 'Commercial Spaces',
    tag: 'Grade-A',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Modern glass commercial office building',
  },
];

export function ExploreLifestyleSection() {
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
              />
              <rect
                x="3"
                y="13"
                width="8"
                height="8"
                rx="2"
                stroke="#103492"
                strokeWidth="1.8"
              />
              <path
                d="M17 13.5L20.5 17L17 20.5L13.5 17L17 13.5Z"
                fill="#103492"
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
            href={`#${card.id}`}
            className="b360-lifestyle-card"
          >
            <div className="b360-lifestyle-media">
              <img src={card.image} alt={card.imageAlt} loading="lazy" />
              <span className="b360-lifestyle-tag">{card.tag}</span>
            </div>

            <div className="b360-lifestyle-body">
              <h3 className="b360-lifestyle-card-title">{card.title}</h3>
              <span className="b360-lifestyle-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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
          </a>
        ))}
      </div>
    </section>
  );
}
