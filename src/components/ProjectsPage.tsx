import { useEffect, useMemo, useState } from 'react';
import {
  PROJECTS_DATA,
  type BhkOption,
  type ProjectStatus,
  type PropertyType,
} from '../data/projects';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';

interface ProjectsPageProps {
  search?: string;
  onNavigate: (path: string) => void;
}

const LOCALITIES = [
  'All Localities',
  'Gachibowli',
  'Kokapet',
  'Jubilee Hills',
  'Financial District',
  'Tellapur',
  'Kondapur',
  'Banjara Hills',
  'Madhapur',
  'Narsingi',
];

const PROPERTY_TYPES: { label: string; value: 'all' | PropertyType }[] = [
  { label: 'All Types', value: 'all' },
  { label: 'Apartments', value: 'apartments' },
  { label: 'Villas', value: 'villas' },
  { label: 'Commercial', value: 'commercial' },
];

const BHK_OPTIONS: ('Any BHK' | BhkOption)[] = [
  'Any BHK',
  '2 BHK',
  '3 BHK',
  '4 BHK',
  '5+ BHK',
  'Commercial',
];

const BUDGET_OPTIONS = [
  { label: 'Any Budget', value: 'all' },
  { label: 'Under ₹2 Cr', value: 'under-2' },
  { label: '₹2 Cr – ₹4 Cr', value: '2-4' },
  { label: '₹4 Cr – ₹7 Cr', value: '4-7' },
  { label: '₹7 Cr+', value: '7-plus' },
];

const STATUS_OPTIONS: ('All Status' | ProjectStatus)[] = [
  'All Status',
  'New Launch',
  'Under Construction',
  'Ready to Move',
];

export function ProjectsPage({ search = '', onNavigate }: ProjectsPageProps) {
  const [locality, setLocality] = useState('All Localities');
  const [propertyType, setPropertyType] = useState<'all' | PropertyType>('all');
  const [bhk, setBhk] = useState<'Any BHK' | BhkOption>('Any BHK');
  const [budget, setBudget] = useState('all');
  const [status, setStatus] = useState<'All Status' | ProjectStatus>('All Status');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync URL query params (?type=apartments|villas|commercial, ?status=New Launch)
  useEffect(() => {
    const params = new URLSearchParams(search);
    const typeParam = params.get('type');
    const statusParam = params.get('status');

    if (
      typeParam === 'apartments' ||
      typeParam === 'villas' ||
      typeParam === 'commercial'
    ) {
      setPropertyType(typeParam);
    } else if (!typeParam) {
      setPropertyType('all');
    }

    if (
      statusParam === 'New Launch' ||
      statusParam === 'Under Construction' ||
      statusParam === 'Ready to Move'
    ) {
      setStatus(statusParam);
    } else if (!statusParam) {
      setStatus('All Status');
    }
  }, [search]);

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((item) => {
      if (locality !== 'All Localities' && item.locality !== locality) return false;
      if (propertyType !== 'all' && item.propertyType !== propertyType) return false;
      if (bhk !== 'Any BHK' && !item.bhkOptions.includes(bhk)) return false;
      if (status !== 'All Status' && item.status !== status) return false;

      if (budget === 'under-2' && item.priceLakhs >= 200) return false;
      if (budget === '2-4' && (item.priceLakhs < 200 || item.priceLakhs > 400)) return false;
      if (budget === '4-7' && (item.priceLakhs <= 400 || item.priceLakhs > 700)) return false;
      if (budget === '7-plus' && item.priceLakhs <= 700) return false;

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const match =
          item.name.toLowerCase().includes(q) ||
          item.locality.toLowerCase().includes(q) ||
          item.builder.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [locality, propertyType, bhk, budget, status, searchQuery]);

  const hasActiveFilters =
    locality !== 'All Localities' ||
    propertyType !== 'all' ||
    bhk !== 'Any BHK' ||
    budget !== 'all' ||
    status !== 'All Status' ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setLocality('All Localities');
    setPropertyType('all');
    setBhk('Any BHK');
    setBudget('all');
    setStatus('All Status');
    setSearchQuery('');
    if (window.location.search) {
      onNavigate('/projects');
    }
  };

  return (
    <div className="b360-projects-page">
      <div className="b360-projects-top">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/projects" onNavigate={onNavigate} />

        <div className="b360-projects-hero-inner">
          <div className="b360-breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>Projects in Hyderabad</span>
          </div>

          <h1 className="b360-projects-page-title">
            Curated Developments in Hyderabad
          </h1>

          {/* 5-Parameter Filter Bar (Where | Type | BHK | Budget | Status + Search) */}
          <div className="b360-filter-panel" role="region" aria-label="Filter projects">
            <div className="b360-filter-grid">
              <label className="b360-filter-field">
                <span className="b360-filter-label">Where</span>
                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="b360-filter-select"
                >
                  {LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </label>

              <label className="b360-filter-field">
                <span className="b360-filter-label">Property Type</span>
                <select
                  value={propertyType}
                  onChange={(e) =>
                    setPropertyType(e.target.value as 'all' | PropertyType)
                  }
                  className="b360-filter-select"
                >
                  {PROPERTY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="b360-filter-field">
                <span className="b360-filter-label">BHK / Config</span>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value as 'Any BHK' | BhkOption)}
                  className="b360-filter-select"
                >
                  {BHK_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="b360-filter-field">
                <span className="b360-filter-label">Budget</span>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="b360-filter-select"
                >
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b.value} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="b360-filter-field">
                <span className="b360-filter-label">Status</span>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as 'All Status' | ProjectStatus)
                  }
                  className="b360-filter-select"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="b360-filter-field b360-filter-search-field">
                <span className="b360-filter-label">Search</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Project or builder..."
                  className="b360-filter-input"
                />
              </label>
            </div>

            <div className="b360-filter-meta">
              <span className="b360-filter-count">
                Showing <strong>{filteredProjects.length}</strong> of{' '}
                {PROJECTS_DATA.length} developments
              </span>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="b360-filter-reset"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <main className="b360-projects-results">
        {filteredProjects.length === 0 ? (
          <div className="b360-projects-empty">
            <h2>No developments match your selected filters</h2>
            <p>
              Try broadening your budget, locality, or configuration to view more
              RERA-verified projects.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="b360-btn-primary"
            >
              Show All Developments
            </button>
          </div>
        ) : (
          <div className="b360-projects-grid">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                className="b360-project-card b360-projects-card-anim"
                style={{ animationDelay: `${Math.min(idx * 0.05, 0.35)}s` }}
              >
                <div className="b360-project-media">
                  <img
                    src={project.image}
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
                    <h2 className="b360-project-name">{project.name}</h2>
                    <div className="b360-project-area">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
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
                      <span className="b360-project-price-label">
                        RERA: {project.reraId}
                      </span>
                      <span className="b360-project-price">
                        {project.priceLabel}
                      </span>
                    </div>

                    <a
                      href={`/projects/${project.id}`}
                      className="b360-view-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/projects/${project.id}`);
                      }}
                    >
                      <span>View Now</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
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
        )}
      </main>

      <FooterSection />
    </div>
  );
}
