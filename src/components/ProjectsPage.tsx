import { useEffect, useMemo, useState } from 'react';
import {
  PROJECTS_DATA,
  getProjectSrcSet,
  type BhkOption,
  type ProjectItem,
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
  'Kokapet',
  'Kollur',
  'Kondapur',
  'Kukatpally',
  'Nallagandla',
  'Narsingi',
  'Puppalaguda',
  'Shankarpally',
  'Tellapur',
  'Tukkuguda',
];

const PROPERTY_TYPES: { label: string; value: 'all' | PropertyType }[] = [
  { label: 'All Types', value: 'all' },
  { label: 'Apartments', value: 'apartments' },
  { label: 'Villas', value: 'villas' },
  { label: 'Commercial', value: 'commercial' },
];

const BHK_BY_TYPE: Record<'all' | PropertyType, ('Any BHK' | BhkOption)[]> = {
  all: ['Any BHK', '2 BHK', '3 BHK', '4 BHK', '4+ BHK', 'Commercial'],
  apartments: ['Any BHK', '2 BHK', '3 BHK', '4 BHK'],
  villas: ['Any BHK', '3 BHK', '4 BHK', '4+ BHK'],
  commercial: ['Any BHK', 'Commercial'],
};

interface BudgetOption {
  label: string;
  value: string;
  minLakhs?: number;
  maxLakhs?: number;
}

const BUDGET_BY_TYPE: Record<'all' | PropertyType, BudgetOption[]> = {
  all: [
    { label: 'Any Budget', value: 'all' },
    { label: '₹1 Cr – ₹2 Cr', value: '100-200', minLakhs: 100, maxLakhs: 200 },
    { label: '₹2 Cr – ₹4 Cr', value: '200-400', minLakhs: 200, maxLakhs: 400 },
    { label: '₹4 Cr – ₹7 Cr', value: '400-700', minLakhs: 400, maxLakhs: 700 },
    { label: '₹7+ Cr', value: '700-plus', minLakhs: 700 },
  ],
  apartments: [
    { label: 'Any Budget', value: 'all' },
    { label: '₹1 Cr – ₹1.5 Cr', value: '100-150', minLakhs: 100, maxLakhs: 150 },
    { label: '₹1.5 Cr – ₹2 Cr', value: '150-200', minLakhs: 150, maxLakhs: 200 },
    { label: '₹2 Cr – ₹2.5 Cr', value: '200-250', minLakhs: 200, maxLakhs: 250 },
    { label: '₹2.5 Cr – ₹3 Cr', value: '250-300', minLakhs: 250, maxLakhs: 300 },
    { label: '₹3 Cr – ₹3.5 Cr', value: '300-350', minLakhs: 300, maxLakhs: 350 },
    { label: '₹3.5 Cr – ₹4 Cr', value: '350-400', minLakhs: 350, maxLakhs: 400 },
    { label: '₹4+ Cr', value: '400-plus', minLakhs: 400 },
  ],
  villas: [
    { label: 'Any Budget', value: 'all' },
    { label: '₹1.5 Cr – ₹2 Cr', value: '150-200', minLakhs: 150, maxLakhs: 200 },
    { label: '₹2 Cr – ₹3 Cr', value: '200-300', minLakhs: 200, maxLakhs: 300 },
    { label: '₹3 Cr – ₹4 Cr', value: '300-400', minLakhs: 300, maxLakhs: 400 },
    { label: '₹4 Cr – ₹5 Cr', value: '400-500', minLakhs: 400, maxLakhs: 500 },
    { label: '₹5 Cr – ₹6 Cr', value: '500-600', minLakhs: 500, maxLakhs: 600 },
    { label: '₹6 Cr – ₹7 Cr', value: '600-700', minLakhs: 600, maxLakhs: 700 },
    { label: '₹7 Cr – ₹8 Cr', value: '700-800', minLakhs: 700, maxLakhs: 800 },
    { label: '₹8 Cr – ₹9 Cr', value: '800-900', minLakhs: 800, maxLakhs: 900 },
    { label: '₹9+ Cr', value: '900-plus', minLakhs: 900 },
  ],
  commercial: [
    { label: 'Any Budget', value: 'all' },
    { label: '₹1 Cr – ₹2 Cr', value: '100-200', minLakhs: 100, maxLakhs: 200 },
    { label: '₹2 Cr – ₹3 Cr', value: '200-300', minLakhs: 200, maxLakhs: 300 },
    { label: '₹3 Cr – ₹4 Cr', value: '300-400', minLakhs: 300, maxLakhs: 400 },
    { label: '₹4+ Cr', value: '400-plus', minLakhs: 400 },
  ],
};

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
  const [dynamicProjects, setDynamicProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    let active = true;
    fetch('https://bridl-crm.vercel.app/api/properties')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.properties)) return;
        setDynamicProjects(data.properties as ProjectItem[]);
      })
      .catch(() => {
        // Silent fallback to static PROJECTS_DATA
      });
    return () => {
      active = false;
    };
  }, []);

  const allProjects = useMemo(() => {
    const existingIds = new Set(PROJECTS_DATA.map((p) => p.id));
    const extras = dynamicProjects.filter((p) => p && p.id && !existingIds.has(p.id));
    return [...PROJECTS_DATA, ...extras];
  }, [dynamicProjects]);

  // Sync URL query params (?type=apartments|villas|commercial, ?status=New Launch)
  useEffect(() => {
    const params = new URLSearchParams(search);
    const typeParam = params.get('type');
    const statusParam = params.get('status');
    const localityParam = params.get('locality');

    if (localityParam && LOCALITIES.includes(localityParam)) {
      setLocality(localityParam);
    } else if (!localityParam) {
      setLocality('All Localities');
    }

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

  const budgetOptions = BUDGET_BY_TYPE[propertyType];
  const bhkOptions = BHK_BY_TYPE[propertyType];

  // Reset budget and bhk if current selection isn't valid for the newly chosen propertyType
  useEffect(() => {
    if (!budgetOptions.some((opt) => opt.value === budget)) {
      setBudget('all');
    }
    if (!bhkOptions.includes(bhk)) {
      setBhk('Any BHK');
    }
  }, [propertyType, budgetOptions, budget, bhkOptions, bhk]);

  const filteredProjects = useMemo(() => {
    const selectedBudget = budgetOptions.find((opt) => opt.value === budget);

    return allProjects.filter((item) => {
      if (locality !== 'All Localities' && item.locality !== locality) return false;
      if (propertyType !== 'all' && item.propertyType !== propertyType) return false;
      if (bhk !== 'Any BHK' && !item.bhkOptions.includes(bhk)) return false;
      if (status !== 'All Status' && item.status !== status) return false;

      if (selectedBudget && selectedBudget.value !== 'all') {
        if (
          selectedBudget.minLakhs !== undefined &&
          item.priceLakhs < selectedBudget.minLakhs
        ) {
          return false;
        }
        if (
          selectedBudget.maxLakhs !== undefined &&
          item.priceLakhs > selectedBudget.maxLakhs
        ) {
          return false;
        }
      }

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
  }, [allProjects, locality, propertyType, bhk, budget, budgetOptions, status, searchQuery]);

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
            Buy Flats, Villas &amp; Offices in Hyderabad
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
                  {bhkOptions.map((opt) => (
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
                  {budgetOptions.map((b) => (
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
                {allProjects.length} developments
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('/add-property')}
                  className="b360-filter-reset"
                  style={{ color: '#103492', fontWeight: 700 }}
                >
                  + List Your Property
                </button>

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
                      <span>View {project.name}</span>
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
