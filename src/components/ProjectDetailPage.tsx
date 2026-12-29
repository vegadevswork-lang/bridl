import { useEffect, useState } from 'react';
import {
  PROJECTS_DATA,
  getProjectById,
  getProjectSrcSet,
  type ProjectItem,
  type PropertyType,
} from '../data/projects';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';
import { sendProjectEnquiry } from '../lib/bridl360-crm';
import {
  validateLeadEmail,
  validateLeadName,
  validateLeadPhone,
} from '../lib/validation';

const TYPE_HEADINGS: Record<PropertyType, string> = {
  apartments: 'Similar Residential Apartments',
  villas: 'Similar Luxury Villas',
  commercial: 'Similar Commercial Spaces',
};

interface ProjectDetailPageProps {
  projectId: string;
  onNavigate: (path: string) => void;
}

export function ProjectDetailPage({
  projectId,
  onNavigate,
}: ProjectDetailPageProps) {
  const staticProject = getProjectById(projectId);
  const [dynamicProject, setDynamicProject] = useState<ProjectItem | null>(null);
  const [loadingDynamic, setLoadingDynamic] = useState(!staticProject);

  useEffect(() => {
    if (staticProject) {
      setLoadingDynamic(false);
      return;
    }
    let active = true;
    setLoadingDynamic(true);
    fetch('https://bridl-crm.vercel.app/api/properties')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data || !Array.isArray(data.properties)) return;
        const found = (data.properties as ProjectItem[]).find((p) => p.id === projectId) || null;
        setDynamicProject(found);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingDynamic(false);
      });
    return () => {
      active = false;
    };
  }, [projectId, staticProject]);

  const project = staticProject || dynamicProject;

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (loadingDynamic) {
    return (
      <div className="b360-projects-page">
        <Navbar currentPath="/projects" onNavigate={onNavigate} />
        <main className="b360-detail-not-found">
          <p>Loading property details...</p>
        </main>
        <FooterSection />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="b360-projects-page">
        <Navbar currentPath="/projects" onNavigate={onNavigate} />
        <main className="b360-detail-not-found">
          <h1>Property not found</h1>
          <p>The development you are looking for may have moved or been updated.</p>
          <button
            type="button"
            className="b360-btn-primary"
            onClick={() => onNavigate('/projects')}
          >
            Back to All Projects
          </button>
        </main>
        <FooterSection />
      </div>
    );
  }

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err =
      validateLeadName(name) ||
      validateLeadEmail(email, true) ||
      validateLeadPhone(phone, '+91');
    if (err) {
      setFormError(err);
      return;
    }

    setSubmitting(true);
    setFormError('');

    const res = await sendProjectEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      project,
      consent,
      company_website: honeypot,
      formLoadedAt,
    });

    setSubmitting(false);
    if (!res.ok) {
      setFormError(res.error || 'Could not submit enquiry. Please check your details.');
      return;
    }

    setIsSubmitted(true);
  };

  const similarProjects = PROJECTS_DATA.filter(
    (p) => p.propertyType === project.propertyType && p.id !== project.id,
  ).slice(0, 3);

  return (
    <div className="b360-detail-page">
      <div className="b360-detail-top">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/projects" onNavigate={onNavigate} />

        <div className="b360-detail-container">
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
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
            >
              Projects
            </a>
            <span aria-hidden="true">/</span>
            <span>{project.name}</span>
          </div>

          <div className="b360-detail-grid">
            {/* Left Column: Property Visuals & Specs */}
            <div className="b360-detail-main">
              <div className="b360-detail-media">
                <img
                  src={project.image}
                  srcSet={getProjectSrcSet(project.image)}
                  sizes="(max-width: 768px) 100vw, 760px"
                  alt={project.imageAlt}
                  fetchPriority="high"
                />
                <div className="b360-project-badges">
                  <span className="b360-project-status">{project.status}</span>
                  <span className="b360-project-builder">{project.builder}</span>
                </div>
              </div>

              <div className="b360-detail-header">
                <h1 className="b360-detail-title">{project.name}</h1>
                <div className="b360-detail-location">
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

              <div className="b360-detail-specs-grid">
                <div className="b360-detail-spec-box">
                  <span className="b360-detail-spec-label">Configuration</span>
                  <span className="b360-detail-spec-val">
                    {project.bhkOptions.join(', ')}
                  </span>
                </div>
                <div className="b360-detail-spec-box">
                  <span className="b360-detail-spec-label">Land &amp; Scale</span>
                  <span className="b360-detail-spec-val">{project.landArea}</span>
                </div>
                <div className="b360-detail-spec-box">
                  <span className="b360-detail-spec-label">Possession</span>
                  <span className="b360-detail-spec-val">{project.possession}</span>
                </div>
                <div className="b360-detail-spec-box">
                  <span className="b360-detail-spec-label">RERA Registration</span>
                  <span className="b360-detail-spec-val">{project.reraId}</span>
                </div>
              </div>

              <div className="b360-detail-section">
                <h2 className="b360-detail-h2">About the Development</h2>
                <p className="b360-detail-overview">{project.overview}</p>
              </div>

              <div className="b360-detail-section">
                <h2 className="b360-detail-h2">Key Highlights</h2>
                <ul className="b360-detail-highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <circle cx="8" cy="8" r="7" fill="#103492" fillOpacity="0.1" />
                        <path
                          d="M5.2 8.2L7.1 10.1L10.8 6.2"
                          stroke="#103492"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Sticky Pricing & Enquire Now Card */}
            <aside className="b360-detail-sidebar">
              <div className="b360-enquiry-card">
                <div className="b360-enquiry-price-row">
                  <div>
                    <span className="b360-enquiry-label">Starting Price</span>
                    <div className="b360-enquiry-price">{project.priceLabel}</div>
                  </div>
                  <span className="b360-enquiry-rera">Zero Brokerage</span>
                </div>

                <div className="b360-enquiry-specs-line">{project.specs}</div>
                <p style={{ fontSize: '12px', color: '#52525b', margin: '0 0 14px', lineHeight: 1.45 }}>
                  Verify the TS-RERA ID before booking. Zero buyer brokerage.
                </p>

                {!isFormOpen && !isSubmitted && (
                  <button
                    type="button"
                    className="b360-btn-primary b360-enquiry-trigger"
                    onClick={() => setIsFormOpen(true)}
                  >
                    <span>Enquire Now</span>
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
                )}

                {isFormOpen && !isSubmitted && (
                  <form onSubmit={handleEnquirySubmit} className="b360-enquiry-form">
                    <div className="b360-enquiry-form-title">
                      Get Floor Plans &amp; Direct Builder Price
                    </div>

                    <label className="b360-form-field">
                      <span>Full Name</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                      />
                    </label>

                    <label className="b360-form-field">
                      <span>Email Address</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                      />
                    </label>

                    <label className="b360-form-field">
                      <span>Phone Number</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                      />
                    </label>

                    <input
                      type="text"
                      name="company_website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ display: 'none' }}
                      aria-hidden="true"
                    />

                    <label className="b360-consent-row">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        required
                      />
                      <span>
                        I authorize Bridl360 consultants to contact me via phone,
                        WhatsApp, or email.
                      </span>
                    </label>

                    {formError && (
                      <div role="alert" style={{ fontSize: '13px', color: '#dc2626', fontWeight: 600 }}>
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="b360-btn-primary b360-enquiry-trigger"
                    >
                      <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    </button>
                  </form>
                )}

                {isSubmitted && (
                  <div className="b360-enquiry-success" role="status">
                    <div className="b360-enquiry-success-badge">Enquiry Recorded</div>
                    <p>
                      Thank you, <strong>{name}</strong>. Our advisory desk will
                      reach out regarding <strong>{project.name}</strong> ({project.locality}).
                    </p>
                  </div>
                )}

                <div className="b360-enquiry-note">
                  Bridl360 Property Consultant · {project.builder}
                </div>
              </div>
            </aside>
          </div>

          {similarProjects.length > 0 && (
            <section
              className="b360-similar-section"
              aria-labelledby="similar-projects-heading"
            >
              <div className="b360-similar-header">
                <h2 id="similar-projects-heading" className="b360-similar-title">
                  {TYPE_HEADINGS[project.propertyType]}
                </h2>
                <a
                  href={`/projects?type=${project.propertyType}`}
                  className="b360-similar-all"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects?type=${project.propertyType}`);
                  }}
                >
                  <span>View All</span>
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

              <div className="b360-projects-grid">
                {similarProjects.map((item) => (
                  <article key={item.id} className="b360-project-card">
                    <div className="b360-project-media">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" />
                      <div className="b360-project-badges">
                        <span className="b360-project-status">{item.status}</span>
                        <span className="b360-project-builder">{item.builder}</span>
                      </div>
                    </div>

                    <div className="b360-project-body">
                      <div>
                        <h3 className="b360-project-name">{item.name}</h3>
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
                            {item.locality}, {item.city}
                          </span>
                        </div>
                      </div>

                      <div className="b360-project-specs">{item.specs}</div>

                      <div className="b360-project-footer">
                        <div className="b360-project-price-block">
                          <span className="b360-project-price-label">
                            Starting Price
                          </span>
                          <span className="b360-project-price">
                            {item.priceLabel}
                          </span>
                        </div>

                        <a
                          href={`/projects/${item.id}`}
                          className="b360-view-btn"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/projects/${item.id}`);
                          }}
                        >
                          <span>View {item.name}</span>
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
            </section>
          )}
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
