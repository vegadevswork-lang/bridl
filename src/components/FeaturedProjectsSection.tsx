import { useEffect, useRef, useState } from 'react';
import { PROJECTS_DATA, getProjectSrcSet } from '../data/projects';

interface FeaturedProjectsSectionProps {
  onNavigate?: (path: string) => void;
}

const FEATURED_PROJECTS = PROJECTS_DATA.slice(0, 9);

const CARDS_PER_PAGE = 3;
const TOTAL_PAGES = Math.ceil(FEATURED_PROJECTS.length / CARDS_PER_PAGE);

export function FeaturedProjectsSection({
  onNavigate,
}: FeaturedProjectsSectionProps) {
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
                  className="b360-hicon-tower"
                />
                <path
                  d="M2.5 20H21.5"
                  stroke="#09090B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M7.5 10V11.5M7.5 14V15.5"
                  stroke="#103492"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="b360-hicon-fade"
                />
                <path
                  d="M15 11.5V13M15 15.5V17"
                  stroke="#103492"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="b360-hicon-fade b360-hicon-d1"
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
              <img
                src={project.image}
                srcSet={getProjectSrcSet(project.image)}
                sizes="(max-width: 640px) 460px, 420px"
                alt={project.imageAlt}
                loading="lazy"
              />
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
                  <span>
                    {project.locality}, {project.city}
                  </span>
                </div>
              </div>

              <div className="b360-project-specs">{project.specs}</div>

              <div className="b360-project-footer">
                <div className="b360-project-price-block">
                  <span className="b360-project-price-label">Starting Price</span>
                  <span className="b360-project-price">{project.priceLabel}</span>
                </div>

                <a
                  href={`/projects/${project.id}`}
                  className="b360-view-btn"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(`/projects/${project.id}`);
                    }
                  }}
                >
                  <span>View {project.name}</span>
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
