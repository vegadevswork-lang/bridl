import { useState } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';
import { sendConsultation } from '../lib/bridl360-crm';
import {
  validateLeadEmail,
  validateLeadName,
  validateLeadPhone,
} from '../lib/validation';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

const MAPS_URL = 'https://maps.app.goo.gl/PLKbTb5sQimA3MSy5?g_st=aw';

const HYD_LOCATIONS = [
  'Gachibowli',
  'Kokapet',
  'Financial District',
  'Jubilee Hills',
  'Tellapur',
  'Kondapur',
  'KPHB / Kukatpally',
  'Banjara Hills',
  'Narsingi',
  'Manikonda',
  'Madhapur',
  'Miyapur',
  'Bachupally',
  'Shamshabad',
  'Kompally',
  'Uppal',
];

const BUDGET_RANGES = [
  { id: 'under-1.3', label: 'Under ₹1.3 Cr' },
  { id: '1.3-3', label: '₹1.3 Cr – ₹3 Cr' },
  { id: '3-6', label: '₹3 Cr – ₹6 Cr' },
  { id: '6-plus', label: '₹6 Cr+' },
];

const BHK_OPTIONS = ['2 BHK', '3 BHK', '4 BHK', '5+ BHK'];

const PROPERTY_TYPES = ['Apartments', 'Villas', 'Commercial Spaces'];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');

  const [location, setLocation] = useState('Kokapet');
  const [isCustomLocation, setIsCustomLocation] = useState(false);
  const [customLocation, setCustomLocation] = useState('');
  const [budgetId, setBudgetId] = useState('1.3-3');
  const [bhk, setBhk] = useState('3 BHK');
  const [propertyType, setPropertyType] = useState('Apartments');
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err =
      validateLeadName(name) ||
      validateLeadEmail(email, true) ||
      validateLeadPhone(phone, countryCode);
    if (err) {
      setFormError(err);
      return;
    }
    setFormError('');
    setStep(2);
  };

  const resolvedLocation = isCustomLocation
    ? customLocation.trim() || 'Hyderabad'
    : location;

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err =
      validateLeadName(name) ||
      validateLeadEmail(email, true) ||
      validateLeadPhone(phone, countryCode);
    if (err) {
      setFormError(err);
      setStep(1);
      return;
    }

    setSubmitting(true);
    setFormError('');

    const res = await sendConsultation({
      name: name.trim(),
      email: email.trim(),
      countryCode,
      mobile: phone.trim(),
      location: resolvedLocation,
      budgetId,
      bhk: propertyType === 'Commercial Spaces' ? 'Commercial' : bhk,
      propertyType,
      consent,
      company_website: honeypot,
      formLoadedAt,
    });

    setSubmitting(false);
    if (!res.ok) {
      setFormError(res.error || 'Could not submit request. Please check your details.');
      return;
    }

    setIsSubmitted(true);
  };

  return (
    <div className="b360-contact-page">
      <div className="b360-contact-top">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/contact" onNavigate={onNavigate} />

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
            <span aria-hidden="true">/</span>
            <span>Contact Us</span>
          </div>

          <h1 className="b360-contact-title">
            Contact Bridl360 Hyderabad for Honest Property Advice
          </h1>
          <p className="b360-contact-sub">
            Tell us what home or office you want to buy in Hyderabad. Call us,
            send a WhatsApp message, or book a free site visit with zero buyer
            brokerage.
          </p>

          {/* Direct Channels Row */}
          <div className="b360-contact-channels">
            <a href="tel:+919966696961" className="b360-channel-card">
              <span className="b360-channel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 4H9L11 9L8.5 10.5C9.6 12.8 11.2 14.4 13.5 15.5L15 13L20 15V19C20 20.1 19.1 21 18 21C10.2 21 3 13.8 3 6C3 4.9 3.9 4 5 4Z"
                    stroke="#103492"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <div className="b360-channel-label">Call Our Expert</div>
                <div className="b360-channel-val">+91 99666 96961</div>
              </div>
            </a>

            <a
              href="https://wa.me/919966696961"
              target="_blank"
              rel="noopener noreferrer"
              className="b360-channel-card"
            >
              <span className="b360-channel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3C7.03 3 3 6.86 3 11.62C3 13.45 3.6 15.14 4.62 16.53L3.5 20.5L7.68 19.44C8.98 20.11 10.45 20.48 12 20.48C16.97 20.48 21 16.62 21 11.86C21 7.1 16.97 3 12 3Z"
                    stroke="#103492"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9.5 9.2C9.8 9.2 10.4 10.5 10.5 10.8C10.6 11.1 10.1 11.5 10.1 11.7C10.1 12 11.1 13.4 12.6 14C12.9 14.1 13.3 13.6 13.6 13.7C13.9 13.8 15 14.3 15 14.6C15 15 14.4 15.7 13.6 15.7C12.3 15.7 8.8 13.2 8.8 10.5C8.8 9.7 9.2 9.2 9.5 9.2Z"
                    fill="#103492"
                  />
                </svg>
              </span>
              <div>
                <div className="b360-channel-label">WhatsApp</div>
                <div className="b360-channel-val">+91 99666 96961</div>
              </div>
            </a>

            <a href="mailto:connect@bridl360.com" className="b360-channel-card">
              <span className="b360-channel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="3"
                    stroke="#103492"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M4.5 7L12 12.8L19.5 7"
                    stroke="#09090B"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <div className="b360-channel-label">Email Us</div>
                <div className="b360-channel-val">connect@bridl360.com</div>
              </div>
            </a>

            <a
              href="https://www.instagram.com/bridl360"
              target="_blank"
              rel="noopener noreferrer"
              className="b360-channel-card"
            >
              <span className="b360-channel-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="#103492"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="12" r="4" stroke="#09090B" strokeWidth="1.8" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="#103492" />
                </svg>
              </span>
              <div>
                <div className="b360-channel-label">Instagram</div>
                <div className="b360-channel-val">@bridl360</div>
              </div>
            </a>
          </div>

          {/* Side-by-Side Grid: Smooth 2-Step Consultation Form (Left) + Clickable Office Map (Right) */}
          <div className="b360-contact-main-grid">
            <div className="b360-contact-form-card">
              <div className="b360-form-step-head">
                <div>
                  <h2 className="b360-contact-card-title">
                    Request a 1-on-1 Consultation
                  </h2>
                  <p className="b360-contact-card-sub" style={{ marginBottom: 0 }}>
                    {isSubmitted
                      ? 'Your enquiry has been received.'
                      : step === 1
                        ? 'Step 1 of 2 · Your contact details'
                        : 'Step 2 of 2 · Tap your preferences'}
                  </p>
                </div>

                {!isSubmitted && (
                  <div className="b360-step-dots" aria-hidden="true">
                    <span className="b360-step-pill" data-active={step === 1} />
                    <span className="b360-step-pill" data-active={step === 2} />
                  </div>
                )}
              </div>

              {isSubmitted ? (
                <div className="b360-enquiry-success" role="status" style={{ marginTop: '20px' }}>
                  <div className="b360-enquiry-success-badge">
                    Consultation Scheduled
                  </div>
                  <p>
                    Thank you, <strong>{name}</strong>. Our property consultant
                    will reach out on{' '}
                    <strong>
                      {countryCode} {phone}
                    </strong>{' '}
                    with curated <strong>{propertyType}</strong> options in{' '}
                    <strong>{resolvedLocation}</strong>.
                  </p>
                  <button
                    type="button"
                    className="b360-btn-secondary"
                    style={{ width: 'fit-content', marginTop: '8px' }}
                    onClick={() => {
                      setIsSubmitted(false);
                      setStep(1);
                      setName('');
                      setEmail('');
                      setPhone('');
                    }}
                  >
                    Start New Request
                  </button>
                </div>
              ) : step === 1 ? (
                <form
                  key="step-1"
                  onSubmit={handleStep1Submit}
                  className="b360-contact-form b360-step-anim"
                >
                  <label className="b360-form-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </label>

                  <label className="b360-form-field">
                    <span>Email ID *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>

                  <div className="b360-form-field">
                    <span>Mobile Number *</span>
                    <div className="b360-phone-row">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="b360-country-select"
                        aria-label="Country code"
                      >
                        <option value="+91">+91 (IN)</option>
                        <option value="+1">+1 (US)</option>
                        <option value="+44">+44 (UK)</option>
                        <option value="+971">+971 (UAE)</option>
                        <option value="+65">+65 (SG)</option>
                      </select>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="99666 96961"
                      />
                    </div>
                  </div>

                  {formError && (
                    <div role="alert" style={{ fontSize: '13px', color: '#dc2626', fontWeight: 600 }}>
                      {formError}
                    </div>
                  )}

                  <button type="submit" className="b360-btn-primary b360-enquiry-trigger">
                    <span>Continue</span>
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
                </form>
              ) : (
                <form
                  key="step-2"
                  onSubmit={handleFinalSubmit}
                  className="b360-contact-form b360-step-anim"
                >
                  {/* 1. Location in Hyderabad (Dropdown with inline manual option) */}
                  <div className="b360-form-field">
                    <span>Preferred Location in Hyderabad</span>
                    {isCustomLocation ? (
                      <div className="b360-inline-loc-wrap">
                        <input
                          type="text"
                          required
                          autoFocus
                          value={customLocation}
                          onChange={(e) => setCustomLocation(e.target.value)}
                          placeholder="Type your preferred location..."
                        />
                        <button
                          type="button"
                          className="b360-inline-loc-reset"
                          onClick={() => {
                            setIsCustomLocation(false);
                            setCustomLocation('');
                          }}
                          aria-label="Back to location dropdown"
                        >
                          ×
                        </button>
                      </div>
                    ) : (
                      <select
                        value={location}
                        onChange={(e) => {
                          if (e.target.value === '__other__') {
                            setIsCustomLocation(true);
                          } else {
                            setLocation(e.target.value);
                          }
                        }}
                        className="b360-filter-select"
                      >
                        {HYD_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                        <option value="__other__">Other (Type manually...)</option>
                      </select>
                    )}
                  </div>

                  {/* 2. Price Range */}
                  <div className="b360-form-field">
                    <span>Budget Range</span>
                    <div className="b360-chip-group">
                      {BUDGET_RANGES.map((range) => (
                        <button
                          key={range.id}
                          type="button"
                          className="b360-chip"
                          data-selected={budgetId === range.id}
                          onClick={() => setBudgetId(range.id)}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Fixed BHKs */}
                  <div className="b360-form-field">
                    <span>Configuration (BHK)</span>
                    <div className="b360-chip-group">
                      {BHK_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className="b360-chip"
                          data-selected={bhk === opt}
                          onClick={() => setBhk(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 4. Property Type */}
                  <div className="b360-form-field">
                    <span>Property Type</span>
                    <div className="b360-chip-group">
                      {PROPERTY_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className="b360-chip"
                          data-selected={propertyType === type}
                          onClick={() => setPropertyType(type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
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

                  <div className="b360-step-actions">
                    <button
                      type="button"
                      className="b360-btn-secondary"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="b360-btn-primary"
                      style={{ flex: 1, justifyContent: 'center' }}
                    >
                      <span>{submitting ? 'Submitting...' : 'Request Consultation'}</span>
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
                  </div>
                </form>
              )}
            </div>

            {/* Right: Clickable Office Map */}
            <div className="b360-contact-map-card">
              <div className="b360-contact-map-head">
                <div>
                  <span className="b360-about-kicker">HYDERABAD OFFICE · 9:30 AM – 6:00 PM</span>
                  <h2 className="b360-contact-card-title" style={{ marginTop: '4px' }}>
                    Flat No 303, Geetanjali Towers, Beside Nexus Mall
                  </h2>
                  <p className="b360-contact-card-sub" style={{ marginBottom: 0 }}>
                    JNTU Road, KPHB 6th Phase, Kukatpally, Hyderabad 500085
                  </p>
                </div>

                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b360-map-open-pill"
                >
                  <span>Open Maps ↗</span>
                </a>
              </div>

              <div className="b360-contact-map-frame">
                <iframe
                  title="Bridl360 Hyderabad Office Location"
                  src="https://maps.google.com/maps?q=Bridl360%20Kukatpally%20Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="b360-map-click-bar"
                  aria-label="Open Bridl360 Hyderabad location in Google Maps"
                >
                  <span>Click here for turn-by-turn GPS directions</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
