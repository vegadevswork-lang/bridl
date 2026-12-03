import { useEffect, useRef, useState } from 'react';

interface FeaturedProject {
  id: string;
  name: string;
  area: string;
  specs: string;
  price: string;
  status: string;
  builder: string;
  image: string;
  imageAlt: string;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'veranda-residences',
    name: 'The Veranda Residences',
    area: 'Indiranagar, Bengaluru',
    specs: '3 & 4 BHK · 2,150 - 3,400 SQ. FT.',
    price: '₹3.8 Cr Onwards',
    status: 'New Launch',
    builder: 'Prestige Group',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'The Veranda Residences high-rise apartment tower in Indiranagar',
  },
  {
    id: 'aurelia-villas',
    name: 'Aurelia Courtyard Villas',
    area: 'Sarjapur, Bengaluru',
    specs: '4 & 5 BHK · 3,600 - 4,850 SQ. FT.',
    price: '₹5.2 Cr Onwards',
    status: 'Limited Units',
    builder: 'Sobha Limited',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Aurelia Courtyard Villas luxury gated homes',
  },
  {
    id: 'one-horizon-tower',
    name: 'One Horizon Tower',
    area: 'Golf Course Rd, Gurugram',
    specs: 'Grade-A Offices · 2,500 - 12,000 SQ. FT.',
    price: '₹4.6 Cr Onwards',
    status: 'Pre-Leased',
    builder: 'DLF Limited',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'One Horizon Tower commercial glass office facade',
  },
  {
    id: 'bayview-crest',
    name: 'Bayview Crest',
    area: 'Worli Sea Face, Mumbai',
    specs: '3 & 4 BHK · 1,980 - 3,250 SQ. FT.',
    price: '₹8.9 Cr Onwards',
    status: 'Ready to Move',
    builder: 'Godrej Properties',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Bayview Crest luxury waterfront residences in Mumbai',
  },
  {
    id: 'terraces-jubilee',
    name: 'The Terraces at Jubilee',
    area: 'Jubilee Hills, Hyderabad',
    specs: '4 BHK Sky Homes · 3,100 - 4,200 SQ. FT.',
    price: '₹4.1 Cr Onwards',
    status: 'New Launch',
    builder: 'Brigade Group',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'The Terraces at Jubilee modern architectural residence',
  },
  {
    id: 'bandra-atrium',
    name: 'Bandra Business Atrium',
    area: 'BKC, Mumbai',
    specs: 'Commercial Suites · 1,800 - 8,500 SQ. FT.',
    price: '₹6.4 Cr Onwards',
    status: 'High Yield',
    builder: 'Prestige Group',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Bandra Business Atrium modern Grade-A commercial workspace',
  },
  {
    id: 'whitefield-canopy',
    name: 'Whitefield Canopy',
    area: 'Whitefield, Bengaluru',
    specs: '3 & 4 BHK · 1,640 - 2,780 SQ. FT.',
    price: '₹2.4 Cr Onwards',
    status: 'Pre-Launch',
    builder: 'Brigade Group',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Whitefield Canopy contemporary residential development',
  },
  {
    id: 'sovereign-golf-villas',
    name: 'Sovereign Golf Villas',
    area: 'DLF Phase 5, Gurugram',
    specs: '5 BHK Villas · 4,800 - 6,400 SQ. FT.',
    price: '₹11.5 Cr Onwards',
    status: 'Exclusive',
    builder: 'DLF Limited',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Sovereign Golf Villas luxury estate exterior',
  },
  {
    id: 'financial-district-hub',
    name: 'Financial District Hub',
    area: 'Nanakramguda, Hyderabad',
    specs: 'Office Floors · 3,200 - 15,000 SQ. FT.',
    price: '₹3.9 Cr Onwards',
    status: 'Pre-Leased',
    builder: 'Sobha Limited',
    image:
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Financial District Hub modern commercial tower',
  },
];

const CARDS_PER_PAGE = 3;
const TOTAL_PAGES = Math.ceil(FEATURED_PROJECTS.length / CARDS_PER_PAGE);

export function FeaturedProjectsSection() {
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
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePrev = () => {
    setDirection('prev');
    setPage((prev) => (prev - 1 + TOTAL_PAGES) % TOTAL_PAGES);
  };

  const handleNext = () => {
    setDirection('next');
    setPage((prev) => (prev + 1) % TOTAL_PAGES);
  };

  const visibleProjects = FEATURED_PROJECTS.slice(
    page * CARDS_PER_PAGE,
    page * CARDS_PER_PAGE + CARDS_PER_PAGE,
  );

  return (
    <section
      ref={sectionRef}
      className="b360-featured-section"
      data-visible={isVisible}
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
    >
      <div className="b360-featured-header">
        <div>
          <div className="b360-heading-row">
            <span className="b360-heading-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 20V8.5L11 5V20"
                  stroke="#09090B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 20V10L19 7V20"
                  stroke="#103492"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.5 20H21.5"
                  stroke="#09090B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M7.5 10V11.5M7.5 14V15.5M15 11.5V13M15 15.5V17"
                  stroke="#103492"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <h2 id="featured-projects-heading" className="b360-section-heading">
              Featured Projects
            </h2>
          </div>
          <p className="b360-section-subtitle">
            Handpicked developments across India&apos;s prime corridors.
          </p>
        </div>
      </div>

      <div className="b360-featured-stage">
        {page > 0 && (
          <button
            type="button"
            className="b360-edge-arrow b360-edge-arrow-prev"
            onClick={handlePrev}
            aria-label="Previous 3 projects"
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
          className="b360-featured-grid"
          data-direction={direction}
        >
        {visibleProjects.map((project, idx) => (
          <article
            key={project.id}
            className="b360-project-card"
            style={{ animationDelay: `${idx * 0.08}s` }}
          >
            <div className="b360-project-media">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <div className="b360-project-badges">
                <span className="b360-project-status">{project.status}</span>
                <span className="b360-project-builder">{project.builder}</span>
              </div>
            </div>

            <div className="b360-project-body">
              <div>
                <h3 className="b360-project-name">{project.name}</h3>
                <div className="b360-project-area">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M8 1.5C5.51 1.5 3.5 3.51 3.5 6C3.5 9.25 8 14.5 8 14.5C8 14.5 12.5 9.25 12.5 6C12.5 3.51 10.49 1.5 8 1.5ZM8 7.75C7.03 7.75 6.25 6.97 6.25 6C6.25 5.03 7.03 4.25 8 4.25C8.97 4.25 9.75 5.03 9.75 6C9.75 6.97 8.97 7.75 8 7.75Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span>{project.area}</span>
                </div>
              </div>

              <div className="b360-project-specs">{project.specs}</div>

              <div className="b360-project-footer">
                <div className="b360-project-price-block">
                  <span className="b360-project-price-label">Starting Price</span>
                  <span className="b360-project-price">{project.price}</span>
                </div>

                <a href={`#${project.id}`} className="b360-view-btn">
                  <span>View Now</span>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </article>
        ))}
        </div>

        {page < TOTAL_PAGES - 1 && (
          <button
            type="button"
            className="b360-edge-arrow b360-edge-arrow-next"
            onClick={handleNext}
            aria-label="Next 3 projects"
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
        <div className="b360-page-dots" aria-label="Project page">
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
              aria-label={`Show projects page ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
