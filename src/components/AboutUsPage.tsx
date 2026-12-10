import { useEffect, useRef, useState } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';
import { BlueSectionBackdrop } from './BlueSectionBackdrop';

interface AboutUsPageProps {
  onNavigate: (path: string) => void;
}

const S_CURVE_PATH =
  'M 200 20 C 310 110, 310 210, 200 290 C 90 370, 90 470, 200 550 C 310 630, 310 730, 200 810 C 120 870, 120 930, 200 980';

export function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const [drawProgress, setDrawProgress] = useState(0.35);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      rafId = null;
      const el = journeyRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Progress from 0 when section top enters 75% viewport to 1 when bottom reaches 55%
      const raw = (vh * 0.72 - rect.top) / (rect.height * 0.85);
      setDrawProgress(Math.max(0.12, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const totalLen = 1150;
  const dashOffset = totalLen * (1 - drawProgress);
  return (
    <div className="b360-about-page">
      {/* Top White Hero Split with Large Animated Consultant Ecosystem SVG */}
      <section className="b360-about-hero">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/about" onNavigate={onNavigate} />

        <div className="b360-about-hero-inner">
          <div className="b360-about-copy">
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
              <span>About Us</span>
            </div>

            <div className="b360-heading-row" style={{ marginBottom: '12px' }}>
              <span className="b360-heading-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="8.5"
                    stroke="#09090B"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4.2"
                    stroke="#103492"
                    strokeWidth="1.8"
                    strokeDasharray="5 3"
                    className="b360-hicon-orbit"
                  />
                  <circle cx="12" cy="12" r="1.8" fill="#103492" />
                </svg>
              </span>
              <span className="b360-about-kicker">
                REAL ESTATE CONSULTANTS · HYDERABAD
              </span>
            </div>

            <h1 className="b360-about-title">
              Your Trusted Real Estate Channel Partner in Hyderabad.
            </h1>

            <p className="b360-about-lead">
              Hyderabad has hundreds of new flats and villas. Most buyers feel
              confused by pushy sales calls and confusing terms. When you walk
              into <strong>Bridl360</strong>, we don&apos;t pitch a building
              first — we sit down and listen.
            </p>
            <p className="b360-about-body">
              As a RERA-registered real estate channel partner in Hyderabad
              ([TS-RERA Registration Number]), we understand your budget and
              family needs first. Then we show you verified homes and help you
              buy directly with zero buyer brokerage.
            </p>

            <div className="b360-cta-row">
              <button
                type="button"
                className="b360-btn-primary"
                onClick={() => onNavigate('/projects')}
              >
                <span>Explore Projects</span>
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

              <a
                href="https://www.instagram.com/bridl360"
                target="_blank"
                rel="noopener noreferrer"
                className="b360-btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <span>@bridl360 on Instagram</span>
              </a>
            </div>
          </div>

          {/* Animated 360° Consultant Ecosystem SVG */}
          <div className="b360-about-svg-card">
            <svg
              viewBox="0 0 520 400"
              className="b360-about-hero-svg"
              role="img"
              aria-label="Animated 360-degree Bridl360 real estate consultant ecosystem"
            >
              <defs>
                <radialGradient id="b360AboutCenterGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#103492" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#103492" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g stroke="#103492" strokeOpacity="0.08" strokeWidth="1">
                <path d="M40 80 H480 M40 160 H480 M40 240 H480 M40 320 H480" strokeDasharray="4 6" />
                <path d="M100 30 V370 M260 30 V370 M420 30 V370" strokeDasharray="4 6" />
              </g>

              <circle cx="260" cy="200" r="145" fill="url(#b360AboutCenterGlow)" />
              <circle
                cx="260"
                cy="200"
                r="138"
                fill="none"
                stroke="#103492"
                strokeOpacity="0.2"
                strokeWidth="1.4"
                strokeDasharray="8 8"
                className="b360-about-orbit-slow"
              />
              <circle
                cx="260"
                cy="200"
                r="98"
                fill="none"
                stroke="#09090B"
                strokeOpacity="0.12"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                className="b360-about-orbit-rev"
              />

              <g fill="none" stroke="#103492" strokeOpacity="0.22" strokeWidth="1.6">
                <path d="M120 96 C175 96, 200 160, 260 200" />
                <path d="M400 96 C345 96, 320 160, 260 200" />
                <path d="M120 304 C175 304, 200 240, 260 200" />
                <path d="M400 304 C345 304, 320 240, 260 200" />
              </g>
              <g
                fill="none"
                stroke="#103492"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="7 20"
              >
                <path d="M120 96 C175 96, 200 160, 260 200" className="b360-svg-flow" />
                <path d="M400 96 C345 96, 320 160, 260 200" className="b360-svg-flow b360-flow-d1" />
                <path d="M120 304 C175 304, 200 240, 260 200" className="b360-svg-flow b360-flow-d2" />
                <path d="M400 304 C345 304, 320 240, 260 200" className="b360-svg-flow b360-flow-d3" />
              </g>

              <circle
                cx="260"
                cy="200"
                r="46"
                fill="none"
                stroke="#103492"
                strokeWidth="1.6"
                className="b360-svg-pulse-ring"
              />
              <circle cx="260" cy="200" r="40" fill="#103492" />
              <circle cx="260" cy="200" r="32" fill="none" stroke="#93C5FD" strokeOpacity="0.45" strokeWidth="1" />
              <text
                x="260"
                y="196"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#FFFFFF"
                letterSpacing="0.04em"
              >
                BRIDL
              </text>
              <text
                x="260"
                y="212"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#93C5FD"
                letterSpacing="0.06em"
              >
                CONSULT
              </text>

              <g className="b360-svg-node">
                <rect x="30" y="64" width="148" height="56" rx="14" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
                <circle cx="54" cy="92" r="12" fill="#F0F5FF" />
                <path d="M49 95 L53 91 L56 93 L60 88" stroke="#103492" strokeWidth="1.7" strokeLinecap="round" fill="none" />
                <text x="74" y="88" fontSize="11" fontWeight="700" fill="#09090B">1-on-1 Advisory</text>
                <text x="74" y="103" fontSize="9.5" fontWeight="500" fill="#52525B">Needs &amp; Budget Fit</text>
              </g>

              <g className="b360-svg-node b360-node-2">
                <rect x="342" y="64" width="148" height="56" rx="14" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
                <circle cx="366" cy="92" r="12" fill="#F0F5FF" />
                <path d="M361 98 V88 L366 85 L371 88 V98" stroke="#103492" strokeWidth="1.6" fill="none" />
                <text x="386" y="88" fontSize="11" fontWeight="700" fill="#09090B">40+ Builders</text>
                <text x="386" y="103" fontSize="9.5" fontWeight="500" fill="#52525B">Curated Inventory</text>
              </g>

              <g className="b360-svg-node b360-node-3">
                <rect x="30" y="280" width="148" height="56" rx="14" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" />
                <circle cx="54" cy="308" r="12" fill="#F0F5FF" />
                <path d="M50 308 L53 311 L59 305" stroke="#103492" strokeWidth="1.8" strokeLinecap="round" fill="none" />
                <text x="74" y="304" fontSize="11" fontWeight="700" fill="#09090B">100% RERA</text>
                <text x="74" y="319" fontSize="9.5" fontWeight="500" fill="#52525B">Verified Legalities</text>
              </g>

              <g className="b360-svg-node b360-node-4">
                <rect x="342" y="280" width="148" height="56" rx="14" fill="#09090B" />
                <circle cx="366" cy="308" r="12" fill="#103492" />
                <text x="366" y="312" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">0%</text>
                <text x="386" y="304" fontSize="11" fontWeight="700" fill="#FFFFFF">Direct Purchase</text>
                <text x="386" y="319" fontSize="9.5" fontWeight="500" fill="#93C5FD">Zero Buyer Brokerage</text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Blue Section: From Confused Buyer to Dream Keys in Hand (4-Step Animated SVG Journey) */}
      <section className="b360-about-pillars-section">
        <BlueSectionBackdrop variant="floorplan" />
        <div className="b360-about-pillars-inner">
          <div className="b360-why-header" style={{ opacity: 1, transform: 'none' }}>
            <div className="b360-heading-row">
              <span className="b360-heading-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 20V9L12 4L20 9V20" stroke="#09090B" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M9 20V13H15V20" stroke="#103492" strokeWidth="1.8" strokeLinejoin="round" className="b360-hicon-tower" />
                </svg>
              </span>
              <h2 className="b360-section-heading">
                From Confusion to Confident Ownership
              </h2>
            </div>
            <p className="b360-section-subtitle">
              Our 4-step consultative process turns Hyderabad&apos;s overwhelming market into a clear, confident purchase.
            </p>
          </div>

          <div ref={journeyRef} className="b360-s-journey">
            {/* Center Scroll-Drawn Glowing S-Curve Spine */}
            <svg
              viewBox="0 0 400 1000"
              preserveAspectRatio="none"
              className="b360-s-curve-svg"
              aria-hidden="true"
            >
              <defs>
                <filter id="b360CurveGlow" x="-30%" y="-10%" width="160%" height="120%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Dashed unlit path ahead */}
              <path
                d={S_CURVE_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.22"
                strokeWidth="2.5"
                strokeDasharray="7 8"
              />

              {/* Glowing illuminated path drawn on scroll */}
              <path
                d={S_CURVE_PATH}
                fill="none"
                stroke="#93C5FD"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray={totalLen}
                strokeDashoffset={dashOffset}
                filter="url(#b360CurveGlow)"
              />
            </svg>

            {/* Step 01: Left of Curve */}
            <div className="b360-s-step b360-s-left">
              <article className="b360-s-card">
                <div className="b360-s-card-top">
                  <span className="b360-s-num">01</span>
                  <span className="b360-s-dot" aria-hidden="true" />
                </div>
                <div className="b360-s-title-row">
                  <h3 className="b360-s-title">Too Many Options</h3>
                  <span className="b360-s-pill">Market Confusion</span>
                </div>
                <p className="b360-s-desc">
                  Hundreds of launches across Hyderabad leave buyers unsure which
                  location, builder, or price point actually fits.
                </p>
                <div className="b360-s-svg-mini">
                  <svg viewBox="0 0 280 110" className="b360-why-svg" aria-hidden="true">
                    <rect x="26" y="20" width="48" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" className="b360-j-drift-1" />
                    <rect x="206" y="18" width="48" height="30" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" className="b360-j-drift-2" />
                    <rect x="34" y="64" width="46" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" className="b360-j-drift-2" />
                    <rect x="200" y="64" width="46" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" className="b360-j-drift-1" />
                    <path d="M74 35 L122 55 M206 33 L158 55 M80 76 L122 60 M200 76 L158 60" stroke="#103492" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 6" className="b360-svg-flow" />
                    <circle cx="140" cy="55" r="22" fill="none" stroke="#103492" strokeWidth="1.4" className="b360-svg-pulse-ring" />
                    <circle cx="140" cy="55" r="16" fill="#09090B" className="b360-j-wobble" />
                    <text x="140" y="61" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">?</text>
                  </svg>
                </div>
              </article>
            </div>

            {/* Step 02: Right of Curve */}
            <div className="b360-s-step b360-s-right">
              <article className="b360-s-card">
                <div className="b360-s-card-top">
                  <span className="b360-s-num">02</span>
                  <span className="b360-s-dot" aria-hidden="true" />
                </div>
                <div className="b360-s-title-row">
                  <h3 className="b360-s-title">1-on-1 Consultation</h3>
                  <span className="b360-s-pill">Needs First</span>
                </div>
                <p className="b360-s-desc">
                  Our real estate consultants sit down with you to map family
                  needs, commute, budget, and growth goals before pitching any project.
                </p>
                <div className="b360-s-svg-mini">
                  <svg viewBox="0 0 280 110" className="b360-why-svg" aria-hidden="true">
                    <g className="b360-j-bubble-left">
                      <rect x="30" y="16" width="118" height="38" rx="11" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.3" />
                      <line x1="46" y1="30" x2="130" y2="30" stroke="#09090B" strokeWidth="2.2" strokeLinecap="round" className="b360-j-type-1" />
                      <line x1="46" y1="41" x2="106" y2="41" stroke="#103492" strokeWidth="2.2" strokeLinecap="round" className="b360-j-type-2" />
                    </g>
                    <g className="b360-j-bubble-right">
                      <rect x="132" y="56" width="118" height="38" rx="11" fill="#103492" />
                      <line x1="148" y1="70" x2="232" y2="70" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" className="b360-j-type-1" />
                      <line x1="148" y1="81" x2="208" y2="81" stroke="#93C5FD" strokeWidth="2.2" strokeLinecap="round" className="b360-j-type-2" />
                    </g>
                    <circle cx="52" cy="76" r="13" fill="#09090B" />
                    <path d="M46 76 L50 80 L58 72" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="b360-hicon-check" />
                  </svg>
                </div>
              </article>
            </div>

            {/* Step 03: Left of Curve */}
            <div className="b360-s-step b360-s-left">
              <article className="b360-s-card">
                <div className="b360-s-card-top">
                  <span className="b360-s-num">03</span>
                  <span className="b360-s-dot" aria-hidden="true" />
                </div>
                <div className="b360-s-title-row">
                  <h3 className="b360-s-title">Curated Tours</h3>
                  <span className="b360-s-pill">RERA Verified</span>
                </div>
                <p className="b360-s-desc">
                  Instead of 30 random site visits, we shortlist the top 2–3
                  matching apartments, villas, or commercial spaces side by side.
                </p>
                <div className="b360-s-svg-mini">
                  <svg viewBox="0 0 280 110" className="b360-why-svg" aria-hidden="true">
                    <rect x="34" y="24" width="56" height="62" rx="9" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" opacity="0.7" />
                    <rect x="190" y="24" width="56" height="62" rx="9" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.2" opacity="0.7" />
                    <g className="b360-j-card-pop">
                      <rect x="108" y="14" width="64" height="82" rx="11" fill="#FFFFFF" stroke="#103492" strokeWidth="2" />
                      <rect x="120" y="24" width="40" height="28" rx="6" fill="#103492" fillOpacity="0.14" />
                      <path d="M133 38 L138 43 L148 32" stroke="#103492" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" className="b360-hicon-check" />
                      <rect x="120" y="62" width="40" height="5" rx="2.5" fill="#09090B" />
                      <rect x="120" y="73" width="26" height="4" rx="2" fill="#93C5FD" />
                    </g>
                    <line x1="28" y1="55" x2="252" y2="55" stroke="#103492" strokeWidth="1.6" strokeOpacity="0.35" strokeDasharray="4 4" className="b360-svg-flow" />
                  </svg>
                </div>
              </article>
            </div>

            {/* Step 04: Right of Curve */}
            <div className="b360-s-step b360-s-right">
              <article className="b360-s-card">
                <div className="b360-s-card-top">
                  <span className="b360-s-num">04</span>
                  <span className="b360-s-dot" aria-hidden="true" />
                </div>
                <div className="b360-s-title-row">
                  <h3 className="b360-s-title">Buy Directly With Zero Fee</h3>
                  <span className="b360-s-pill">0% Brokerage</span>
                </div>
                <p className="b360-s-desc">
                  Buy directly through Bridl360 at the builder&apos;s official
                  price. We help with paperwork until registration and handover.
                </p>
                <div className="b360-s-svg-mini">
                  <svg viewBox="0 0 280 110" className="b360-why-svg" aria-hidden="true">
                    <circle cx="140" cy="58" r="42" fill="none" stroke="#103492" strokeOpacity="0.2" strokeWidth="1.4" className="b360-svg-pulse-ring" />
                    <path d="M88 54 L140 16 L192 54 V94 H88 V54 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.8" strokeLinejoin="round" />
                    <g className="b360-j-key-turn">
                      <circle cx="126" cy="62" r="8.5" fill="none" stroke="#103492" strokeWidth="2.5" />
                      <path d="M134.5 62 H164 M155 62 V70 M162 62 V68" stroke="#103492" strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                    <circle cx="102" cy="28" r="3" fill="#103492" className="b360-ls-beacon" />
                    <circle cx="182" cy="30" r="3" fill="#60A5FA" className="b360-ls-beacon" />
                  </svg>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* White Section: Hyderabad Headquarters */}
      <section className="b360-about-hq-section">
        <div className="b360-about-hq-card">
          <div className="b360-about-hq-copy">
            <span className="b360-about-kicker">HYDERABAD CONSULTATION OFFICE</span>
            <h2 className="b360-section-heading" style={{ marginTop: '6px' }}>
              Visit Our Hyderabad Consultation Office
            </h2>
            <p className="b360-about-body" style={{ marginTop: '10px' }}>
              Bridl360, 303, JNTU Rd, beside Nexus Mall, Kukatpally Housing
              Board Colony, K P H B Phase 6, Kukatpally, Hyderabad, Telangana
              500085. Open daily: 9:30 AM – 6:00 PM.
            </p>
            <div className="b360-cta-row" style={{ marginTop: '18px' }}>
              <button
                type="button"
                className="b360-btn-primary"
                onClick={() => onNavigate('/projects')}
              >
                <span>Browse Hyderabad Projects</span>
              </button>
              <a
                href="https://maps.app.goo.gl/KNvTW4ruxMTKmyMJ9?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
                className="b360-btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          <div className="b360-about-hq-map-embed">
            <iframe
              title="Bridl360 Hyderabad Consultation Office Map"
              src="https://maps.google.com/maps?q=303%20JNTU%20Road%20beside%20Nexus%20Mall%20KPHB%20Colony%20Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
