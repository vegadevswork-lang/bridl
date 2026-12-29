import { useState } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';
import { submitPropertyListing } from '../lib/bridl360-crm';
import { validateLeadName, validateLeadPhone } from '../lib/validation';
import type { BhkOption, ProjectStatus, PropertyType } from '../data/projects';

interface AddPropertyPageProps {
  onNavigate: (path: string) => void;
}

const BHK_CHOICES: BhkOption[] = ['2 BHK', '3 BHK', '4 BHK', '4+ BHK', 'Commercial'];
const STATUS_CHOICES: ProjectStatus[] = ['New Launch', 'Under Construction', 'Ready to Move'];
const TYPE_CHOICES: { label: string; value: PropertyType }[] = [
  { label: 'Apartments', value: 'apartments' },
  { label: 'Villas', value: 'villas' },
  { label: 'Commercial', value: 'commercial' },
];
const ROLE_CHOICES: ('Builder' | 'Agent' | 'Owner')[] = ['Builder', 'Agent', 'Owner'];

export function AddPropertyPage({ onNavigate }: AddPropertyPageProps) {
  const [name, setName] = useState('');
  const [builder, setBuilder] = useState('');
  const [locality, setLocality] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType>('apartments');
  const [status, setStatus] = useState<ProjectStatus>('New Launch');
  const [bhkOptions, setBhkOptions] = useState<BhkOption[]>(['3 BHK']);
  const [specs, setSpecs] = useState('');
  const [priceLabel, setPriceLabel] = useState('Price on Request');
  const [priceLakhs, setPriceLakhs] = useState('');
  const [reraId, setReraId] = useState('');
  const [possession, setPossession] = useState('');
  const [landArea, setLandArea] = useState('');
  const [overview, setOverview] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const [role, setRole] = useState<'Builder' | 'Agent' | 'Owner'>('Builder');
  const [submittedByName, setSubmittedByName] = useState('');
  const [submittedByPhone, setSubmittedByPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now());

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleBhk = (opt: BhkOption) => {
    setBhkOptions((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err =
      validateLeadName(submittedByName) ||
      validateLeadPhone(submittedByPhone, '+91');
    if (err) {
      setError(err);
      return;
    }
    if (!name.trim() || !builder.trim() || !locality.trim() || !specs.trim()) {
      setError('Please fill in property name, builder, locality, and configuration specs.');
      return;
    }
    if (bhkOptions.length === 0) {
      setError('Please select at least one configuration.');
      return;
    }

    setSubmitting(true);
    setError('');

    const parsedLakhs = Number(priceLakhs);
    const highlights = highlightsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 10);

    const res = await submitPropertyListing({
      name: name.trim(),
      builder: builder.trim(),
      locality: locality.trim(),
      city: 'Hyderabad',
      propertyType,
      bhkOptions,
      specs: specs.trim(),
      priceLakhs: Number.isFinite(parsedLakhs) && parsedLakhs > 0 ? parsedLakhs : 0,
      priceLabel: priceLabel.trim() || 'Price on Request',
      status,
      reraId: reraId.trim() || 'On Request',
      possession: possession.trim() || 'On Request',
      landArea: landArea.trim(),
      overview: overview.trim(),
      highlights,
      imageUrl: imageUrl.trim(),
      submittedByName: submittedByName.trim(),
      submittedByPhone: submittedByPhone.trim(),
      submittedByRole: role,
      company_website: honeypot,
      formLoadedAt,
    });

    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || 'Could not submit property. Please try again.');
      return;
    }
    setSubmitted(true);
  };

  const previewImage = imageUrl.trim().startsWith('http')
    ? imageUrl.trim()
    : '/assets/projects/brigade-barcelona.webp';

  return (
    <div className="b360-contact-page">
      <div className="b360-contact-top">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/add-property" onNavigate={onNavigate} />

        <div className="b360-contact-container">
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
            <span>/</span>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
            >
              Projects
            </a>
            <span>/</span>
            <span>Add Property</span>
          </div>

          <h1 className="b360-contact-title">List Your Property on Bridl360</h1>
          <p className="b360-contact-subtitle">
            Builders, developers, and channel agents can submit Hyderabad projects
            here. Every listing is quickly verified by our team before going live on
            the Projects page.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '28px',
              alignItems: 'start',
              marginTop: '28px',
            }}
          >
            {/* Left: Form */}
            <div className="b360-contact-card">
              {submitted ? (
                <div className="b360-enquiry-success" role="status">
                  <div className="b360-enquiry-success-badge">Submitted for Verification</div>
                  <h2 style={{ margin: '10px 0 6px', fontSize: '20px' }}>
                    Thank you, {submittedByName}!
                  </h2>
                  <p>
                    <strong>{name}</strong> ({locality}) has been saved to Bridl360 CRM
                    for quick review. Once approved by our team, it will appear live on{' '}
                    <strong>bridl360.com/projects</strong>.
                  </p>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '18px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="b360-btn-primary"
                      onClick={() => onNavigate('/projects')}
                    >
                      <span>View Projects</span>
                    </button>
                    <button
                      type="button"
                      className="b360-btn-secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setSpecs('');
                        setOverview('');
                        setHighlightsText('');
                      }}
                    >
                      Submit Another Property
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="b360-contact-form">
                  <h2 className="b360-contact-card-title">Property Details</h2>
                  <p className="b360-contact-card-sub">
                    Matches the exact card layout on our Properties page.
                  </p>

                  <label className="b360-form-field">
                    <span>Property / Project Name *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Brigade Barcelona"
                    />
                  </label>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <label className="b360-form-field">
                      <span>Builder / Developer *</span>
                      <input
                        type="text"
                        required
                        value={builder}
                        onChange={(e) => setBuilder(e.target.value)}
                        placeholder="e.g. Brigade Group"
                      />
                    </label>

                    <label className="b360-form-field">
                      <span>Locality (Hyderabad) *</span>
                      <input
                        type="text"
                        required
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        placeholder="e.g. Kokapet"
                      />
                    </label>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <label className="b360-form-field">
                      <span>Property Type *</span>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                      >
                        {TYPE_CHOICES.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="b360-form-field">
                      <span>Project Status *</span>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                      >
                        {STATUS_CHOICES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="b360-form-field">
                    <span>Configurations (select all that apply) *</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                      {BHK_CHOICES.map((opt) => {
                        const active = bhkOptions.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleBhk(opt)}
                            style={{
                              padding: '7px 12px',
                              borderRadius: '999px',
                              fontSize: '12px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              border: active ? '1px solid #103492' : '1px solid #cbd5e1',
                              background: active ? '#103492' : '#f8fafc',
                              color: active ? '#ffffff' : '#334155',
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="b360-form-field">
                    <span>Configuration &amp; Size Summary *</span>
                    <input
                      type="text"
                      required
                      value={specs}
                      onChange={(e) => setSpecs(e.target.value)}
                      placeholder="e.g. 3 & 4 BHK · 2,100 - 3,200 SQ. FT."
                    />
                  </label>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <label className="b360-form-field">
                      <span>Price Label</span>
                      <input
                        type="text"
                        value={priceLabel}
                        onChange={(e) => setPriceLabel(e.target.value)}
                        placeholder="e.g. ₹1.8 Cr Onwards"
                      />
                    </label>

                    <label className="b360-form-field">
                      <span>Starting Price (in Lakhs, optional)</span>
                      <input
                        type="number"
                        min="0"
                        value={priceLakhs}
                        onChange={(e) => setPriceLakhs(e.target.value)}
                        placeholder="e.g. 180 for ₹1.8 Cr"
                      />
                    </label>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <label className="b360-form-field">
                      <span>TS-RERA Number</span>
                      <input
                        type="text"
                        value={reraId}
                        onChange={(e) => setReraId(e.target.value)}
                        placeholder="e.g. P02400011156"
                      />
                    </label>

                    <label className="b360-form-field">
                      <span>Possession</span>
                      <input
                        type="text"
                        value={possession}
                        onChange={(e) => setPossession(e.target.value)}
                        placeholder="e.g. Dec 2027 or Ready"
                      />
                    </label>
                  </div>

                  <label className="b360-form-field">
                    <span>Land Area / Scale</span>
                    <input
                      type="text"
                      value={landArea}
                      onChange={(e) => setLandArea(e.target.value)}
                      placeholder="e.g. 10 Acres · 4 Towers · 35 Floors"
                    />
                  </label>

                  <label className="b360-form-field">
                    <span>Project Overview</span>
                    <textarea
                      rows={3}
                      value={overview}
                      onChange={(e) => setOverview(e.target.value)}
                      placeholder="Short honest description of the project, location advantages, and lifestyle."
                    />
                  </label>

                  <label className="b360-form-field">
                    <span>Key Highlights (one per line)</span>
                    <textarea
                      rows={3}
                      value={highlightsText}
                      onChange={(e) => setHighlightsText(e.target.value)}
                      placeholder={'30,000 sq. ft. clubhouse\n5 mins to ORR Exit\n75% open green space'}
                    />
                  </label>

                  <label className="b360-form-field">
                    <span>Cover Image URL (optional, https://...)</span>
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://example.com/project-elevation.jpg"
                    />
                  </label>

                  <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '8px 0' }} />

                  <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>
                    Your Contact (For Verification Only)
                  </h3>

                  <div className="b360-form-field">
                    <span>I am submitting as</span>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {ROLE_CHOICES.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          style={{
                            padding: '6px 14px',
                            borderRadius: '999px',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            border: role === r ? '1px solid #103492' : '1px solid #cbd5e1',
                            background: role === r ? '#eff6ff' : '#ffffff',
                            color: role === r ? '#103492' : '#475569',
                          }}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <label className="b360-form-field">
                      <span>Your Name *</span>
                      <input
                        type="text"
                        required
                        value={submittedByName}
                        onChange={(e) => setSubmittedByName(e.target.value)}
                        placeholder="Full name"
                      />
                    </label>

                    <label className="b360-form-field">
                      <span>Mobile Number *</span>
                      <input
                        type="tel"
                        required
                        value={submittedByPhone}
                        onChange={(e) => setSubmittedByPhone(e.target.value)}
                        placeholder="91234 56780"
                      />
                    </label>
                  </div>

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

                  {error && (
                    <div role="alert" style={{ fontSize: '13px', color: '#dc2626', fontWeight: 600 }}>
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="b360-btn-primary b360-enquiry-trigger"
                  >
                    <span>{submitting ? 'Submitting...' : 'Submit Property for Review'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right: Live Preview Card matching ProjectsPage */}
            <aside style={{ position: 'sticky', top: '96px' }}>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#103492',
                  marginBottom: '10px',
                }}
              >
                Live Properties Page Preview
              </div>
              <article className="b360-proj-card" style={{ cursor: 'default' }}>
                <div className="b360-proj-media">
                  <img
                    src={previewImage}
                    alt={name || 'Property preview'}
                    className="b360-proj-img"
                  />
                  <span className="b360-proj-status-badge">{status}</span>
                </div>
                <div className="b360-proj-body">
                  <div className="b360-proj-top-row">
                    <span className="b360-proj-locality">
                      {locality || 'Locality'}, Hyderabad
                    </span>
                    <span className="b360-proj-builder">
                      {builder || 'Builder Name'}
                    </span>
                  </div>
                  <h2 className="b360-proj-name">
                    {name || 'Your Project Name'}
                  </h2>
                  <p className="b360-proj-specs">
                    {specs || '3 & 4 BHK · 2,100 - 3,200 SQ. FT.'}
                  </p>
                  <div className="b360-proj-footer">
                    <span className="b360-proj-price">
                      {priceLabel || 'Price on Request'}
                    </span>
                    <span className="b360-proj-link">View Details →</span>
                  </div>
                </div>
              </article>
              <p style={{ fontSize: '12px', color: '#64748b', marginTop: '12px', lineHeight: 1.5 }}>
                Your contact number stays private and is only visible to Bridl360
                admins for quick verification before publishing.
              </p>
            </aside>
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
