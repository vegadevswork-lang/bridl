import { useEffect, useRef, useState } from 'react';

interface LocalityCard {
  id: string;
  name: string;
  projectsCount: string;
  avgPrice: string;
  image: string;
  imageAlt: string;
}

const LOCALITIES: LocalityCard[] = [
  {
    id: 'gachibowli',
    name: 'Gachibowli',
    projectsCount: '32 PROJECTS',
    avgPrice: '₹8,728 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Luxury modern residential lobby and lounge in Gachibowli',
  },
  {
    id: 'jubilee-hills',
    name: 'Jubilee Hills',
    projectsCount: '18 PROJECTS',
    avgPrice: '₹14,500 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Contemporary luxury villa architecture in Jubilee Hills',
  },
  {
    id: 'kokapet',
    name: 'Kokapet',
    projectsCount: '27 PROJECTS',
    avgPrice: '₹9,400 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'High-rise residential skyline in Kokapet Neopolis',
  },
  {
    id: 'financial-district',
    name: 'Financial District',
    projectsCount: '24 PROJECTS',
    avgPrice: '₹8,950 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Grade-A commercial and mixed-use towers in Financial District',
  },
  {
    id: 'banjara-hills',
    name: 'Banjara Hills',
    projectsCount: '14 PROJECTS',
    avgPrice: '₹15,200 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Signature luxury residences in Banjara Hills',
  },
  {
    id: 'kondapur',
    name: 'Kondapur',
    projectsCount: '29 PROJECTS',
    avgPrice: '₹8,150 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Modern gated residential community in Kondapur',
  },
  {
    id: 'tellapur',
    name: 'Tellapur',
    projectsCount: '22 PROJECTS',
    avgPrice: '₹7,450 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Contemporary villa enclaves in Tellapur',
  },
  {
    id: 'madhapur',
    name: 'Madhapur',
    projectsCount: '21 PROJECTS',
    avgPrice: '₹9,850 / sq ft avg',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Grade-A commercial spaces and residences in Madhapur',
  },
];

const CARDS_PER_PAGE = 4;
const TOTAL_PAGES = Math.ceil(LOCALITIES.length / CARDS_PER_PAGE);

export function LocalitiesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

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

  const handlePrev = () => {
    setDirection('prev');
    setPage((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setDirection('next');
    setPage((prev) => Math.min(TOTAL_PAGES - 1, prev + 1));
  };

  const visibleLocalities = LOCALITIES.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE,
  );

  return (
    <section
      ref={sectionRef}
      className="b360-localities-section"
      data-visible={isVisible}
      id="localities"
      aria-labelledby="localities-heading"
    >
      <div className="b360-localities-header">
        <div className="b360-heading-row">
          <span className="b360-heading-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <ellipse
                cx="12"
                cy="20"
                rx="4.5"
                ry="1.6"
                stroke="#103492"
                strokeWidth="1.4"
                className="b360-hicon-radar"
              />
              <g className="b360-hicon-pin-bob">
                <path
                  d="M12 19C12 19 18 13.5 18 9C18 5.5 15.3 3 12 3C8.7 3 6 5.5 6 9C6 13.5 12 19 12 19Z"
                  stroke="#09090B"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="9"
                  r="2.4"
                  stroke="#103492"
                  strokeWidth="1.8"
                />
              </g>
            </svg>
          </span>
          <h2 id="localities-heading" className="b360-section-heading">
            Hyderabad&apos;s Prime Corridors
          </h2>
        </div>
        <p className="b360-section-subtitle">
          High-growth micro-markets curated for living and long-term appreciation.
        </p>
      </div>

      <div className="b360-featured-stage">
        {page > 0 && (
          <button
            type="button"
            className="b360-edge-arrow b360-edge-arrow-prev"
            onClick={handlePrev}
            aria-label="Previous 4 localities"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div
          key={`${page}-${direction}`}
          className="b360-localities-grid"
          data-direction={direction}
        >
          {visibleLocalities.map((loc, idx) => (
            <a
              key={loc.id}
              href={`#${loc.id}`}
              className="b360-locality-card"
              style={{ animationDelay: `${idx * 0.06}s` }}
            >
              <img
                src={loc.image}
                alt={loc.imageAlt}
                className="b360-locality-bg"
                loading="lazy"
              />
              <div className="b360-locality-scrim" aria-hidden="true" />

              <div className="b360-locality-content">
                <span className="b360-locality-pin" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 21C12 21 18.5 14.8 18.5 9.8C18.5 6.04 15.59 3 12 3C8.41 3 5.5 6.04 5.5 9.8C5.5 14.8 12 21 12 21Z"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="9.8"
                      r="2.6"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    />
                  </svg>
                </span>

                <div className="b360-locality-meta">
                  <h3 className="b360-locality-name">{loc.name}</h3>
                  <div className="b360-locality-count">{loc.projectsCount}</div>
                  <div className="b360-locality-price">{loc.avgPrice}</div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {page < TOTAL_PAGES - 1 && (
          <button
            type="button"
            className="b360-edge-arrow b360-edge-arrow-next"
            onClick={handleNext}
            aria-label="Next 4 localities"
          >
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>

      <div className="b360-featured-controls">
        <div className="b360-page-dots" aria-label="Locality page">
          {Array.from({ length: TOTAL_PAGES }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className="b360-page-dot"
              data-active={idx === page}
              onClick={() => {
                setDirection(idx > page ? 'next' : 'prev');
                setPage(idx);
              }}
              aria-label={`Show localities page ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
