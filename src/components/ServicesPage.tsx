import { useEffect, useRef, useState } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [visibleRows, setVisibleRows] = useState<Record<string, boolean>>({});
  const rowRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-service-id');
            if (id) {
              setVisibleRows((prev) => ({ ...prev, [id]: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    Object.values(rowRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const setRowRef = (id: string) => (el: HTMLElement | null) => {
    rowRefs.current[id] = el;
  };

  return (
    <div className="b360-services-page">
      {/* Top White Header */}
      <section className="b360-services-hero">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/services" onNavigate={onNavigate} />

        <div className="b360-services-hero-inner">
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
            <span>Services</span>
          </div>

          <h1 className="b360-services-title">
            Real Estate Services in Hyderabad, Built Around You.
          </h1>
          <p className="b360-services-sub">
            From your first property talk in Hyderabad to home loans, NRI help,
            interiors, and registration, our real estate services in Hyderabad
            guide you at every step with zero buyer brokerage.
          </p>
        </div>
      </section>

      {/* SERVICE 01: Real Estate Consulting (White + Blue Side Accent) */}
      <section
        ref={setRowRef('consulting')}
        data-service-id="consulting"
        data-visible={!!visibleRows['consulting']}
        className="b360-srv-row b360-srv-white"
      >
        <div className="b360-srv-container">
          <div className="b360-srv-copy b360-srv-copy-accent">
            <span className="b360-srv-num">01 · PROPERTY ADVICE</span>
            <h2 className="b360-srv-heading">Real Estate Consulting</h2>
            <p className="b360-srv-desc">
              Hyderabad has hundreds of new projects. We start by listening to
              your family needs, daily commute, and budget. Then we check RERA
              papers and builder track records before showing you the best fits.
              (RERA is the government rule that protects your booking.)
            </p>
            <ul className="b360-srv-list">
              <li>1-on-1 call to understand your budget and family needs</li>
              <li>Clear side-by-side comparison across 40+ trusted builders</li>
              <li>Arranged site visits and direct builder pricing with zero buyer fee</li>
            </ul>
            <button
              type="button"
              className="b360-btn-primary"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate('/projects')}
            >
              <span>See Hyderabad Homes</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Precision Architectural Corridor & Yield Matrix SVG */}
          <div className="b360-srv-visual">
            <svg
              viewBox="0 0 500 340"
              className="b360-srv-svg b360-srv-svg-shadow"
              role="img"
              aria-label="Real estate consulting corridor comparison and appreciation matrix"
            >
              <defs>
                <linearGradient id="srv1CurveFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#103492" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#103492" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect width="500" height="340" rx="20" fill="#FFFFFF" />
              {/* CAD background grid */}
              <g stroke="#E2E8F0" strokeWidth="0.8">
                <path d="M24 68 H476 M24 136 H476 M24 204 H476 M24 272 H476" strokeDasharray="3 5" />
                <path d="M125 20 V320 M250 20 V320 M375 20 V320" strokeDasharray="3 5" />
              </g>

              {/* Top Header Bar */}
              <text x="28" y="38" fontSize="10" fontWeight="700" fill="#103492" letterSpacing="0.08em">
                HYDERABAD CORRIDOR BENCHMARK
              </text>
              <rect x="378" y="24" width="94" height="22" rx="11" fill="#F0F5FF" />
              <circle cx="392" cy="35" r="3.5" fill="#103492" className="b360-ls-beacon" />
              <text x="402" y="38.5" fontSize="9.5" fontWeight="700" fill="#103492">
                LIVE DATA
              </text>

              {/* Main Appreciation Chart Card */}
              <rect x="28" y="56" width="276" height="176" rx="14" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
              <text x="44" y="78" fontSize="10.5" fontWeight="600" fill="#52525B">
                5-Year Micro-Market Appreciation
              </text>
              <text x="44" y="98" fontSize="18" fontWeight="700" fill="#09090B">
                +18.4% CAGR
              </text>

              {/* Area + Bezier curve */}
              <path
                d="M44 202 C95 196, 130 165, 175 152 C215 140, 248 118, 286 98 L286 212 L44 212 Z"
                fill="url(#srv1CurveFill)"
              />
              <path
                d="M44 202 C95 196, 130 165, 175 152 C215 140, 248 118, 286 98"
                fill="none"
                stroke="#103492"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="b360-srv-draw-curve"
              />
              {/* Animated Tracer on Curve */}
              <circle r="4.5" fill="#09090B" stroke="#FFFFFF" strokeWidth="1.5">
                <animateMotion
                  dur="3.4s"
                  repeatCount="indefinite"
                  path="M44 202 C95 196, 130 165, 175 152 C215 140, 248 118, 286 98"
                />
              </circle>

              {/* Right Column: Corridor Match Cards */}
              {[
                { y: 56, name: 'Kokapet · Neopolis', price: '₹9,400 / sq.ft', score: '98% Match', cls: 'b360-svg-node' },
                { y: 120, name: 'Financial District', price: '₹8,950 / sq.ft', score: '95% Match', cls: 'b360-svg-node b360-node-2' },
                { y: 184, name: 'Gachibowli West', price: '₹8,728 / sq.ft', score: '92% Match', cls: 'b360-svg-node b360-node-3' },
              ].map((item) => (
                <g key={item.name} className={item.cls}>
                  <rect x="318" y={item.y} width="154" height="52" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
                  <text x="332" y={item.y + 20} fontSize="10.5" fontWeight="700" fill="#09090B">{item.name}</text>
                  <text x="332" y={item.y + 36} fontSize="9.5" fontWeight="500" fill="#52525B">{item.price}</text>
                  <rect x="412" y={item.y + 26} width="48" height="16" rx="8" fill="#103492" fillOpacity="0.1" />
                  <text x="436" y={item.y + 37} textAnchor="middle" fontSize="8" fontWeight="700" fill="#103492">{item.score}</text>
                </g>
              ))}

              {/* Bottom Shortlist Strip */}
              <rect x="28" y="250" width="444" height="62" rx="14" fill="#09090B" />
              <text x="46" y="276" fontSize="10" fontWeight="600" fill="#93C5FD" letterSpacing="0.06em">
                CONSULTANT VERDICT
              </text>
              <text x="46" y="294" fontSize="12" fontWeight="600" fill="#FFFFFF">
                3 RERA-Verified Shortlists Matched to Family &amp; ROI Criteria
              </text>
              <rect x="394" y="266" width="62" height="28" rx="14" fill="#103492" />
              <text x="425" y="284" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
                0% FEE
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* SERVICE 02: Home Loan Consultation (White #FFFFFF) */}
      <section
        ref={setRowRef('loans')}
        data-service-id="loans"
        data-visible={!!visibleRows['loans']}
        className="b360-srv-row b360-srv-white"
      >
        <div className="b360-srv-container b360-srv-reversed">
          {/* Precision Fintech Bank Comparison & EMI Engine SVG */}
          <div className="b360-srv-visual">
            <svg
              viewBox="0 0 500 340"
              className="b360-srv-svg b360-srv-svg-shadow"
              role="img"
              aria-label="Home loan rate comparison and sanction verification engine"
            >
              <rect width="500" height="340" rx="20" fill="#F8FAFC" />
              <rect x="22" y="22" width="456" height="296" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

              {/* Header */}
              <text x="42" y="52" fontSize="10" fontWeight="700" fill="#103492" letterSpacing="0.08em">
                INSTITUTIONAL LENDER MATRIX
              </text>
              <text x="42" y="74" fontSize="18" fontWeight="700" fill="#09090B">
                Pre-Approved Bank Sanction
              </text>

              {/* Animated Bank Rate Comparison Bars */}
              {[
                { y: 102, bank: 'SBI Home Loans', rate: '8.35%', barW: 210, best: true, cls: 'b360-srv-bar-1' },
                { y: 146, bank: 'HDFC Bank', rate: '8.45%', barW: 235, best: false, cls: 'b360-srv-bar-2' },
                { y: 190, bank: 'ICICI Bank', rate: '8.55%', barW: 258, best: false, cls: 'b360-srv-bar-3' },
                { y: 234, bank: 'Axis Bank', rate: '8.65%', barW: 280, best: false, cls: 'b360-srv-bar-4' },
              ].map((b) => (
                <g key={b.bank}>
                  <text x="42" y={b.y + 14} fontSize="11" fontWeight="600" fill="#09090B">{b.bank}</text>
                  <rect x="150" y={b.y + 3} width="260" height="14" rx="7" fill="#F1F5F9" />
                  <rect
                    x="150"
                    y={b.y + 3}
                    width={b.barW}
                    height="14"
                    rx="7"
                    fill={b.best ? '#103492' : '#94A3B8'}
                    className={b.cls}
                  />
                  <text
                    x="456"
                    y={b.y + 14}
                    textAnchor="end"
                    fontSize="11.5"
                    fontWeight="700"
                    fill={b.best ? '#103492' : '#52525B'}
                  >
                    {b.rate}
                  </text>
                </g>
              ))}

              {/* Bottom Sanction Status Strip */}
              <rect x="42" y="268" width="416" height="36" rx="10" fill="#F0F5FF" />
              <circle cx="62" cy="286" r="8" fill="#103492" />
              <path d="M58.5 286 L61 288.5 L66 283.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" className="b360-hicon-check" />
              <text x="80" y="290" fontSize="11" fontWeight="600" fill="#09090B">
                72-Hour Express Eligibility &amp; Legal File Processing
              </text>
              <line x1="42" y1="268" x2="458" y2="268" stroke="#103492" strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="8 12" className="b360-svg-flow" />
            </svg>
          </div>

          <div className="b360-srv-copy b360-srv-copy-accent">
            <span className="b360-srv-num">02 · HOME LOANS</span>
            <h2 className="b360-srv-heading">Home Loan Consultation</h2>
            <p className="b360-srv-desc">
              Getting the right loan rate matters just as much as picking the
              right home. Our finance team compares offers from top Indian banks
              so you lock in a low monthly EMI (your fixed monthly payment).
            </p>
            <ul className="b360-srv-list">
              <li>Compare interest rates and processing fees across top banks</li>
              <li>Check your loan eligibility before you pay any booking amount</li>
              <li>Paperwork pickup and timely bank payout coordination</li>
            </ul>
            <button
              type="button"
              className="b360-btn-primary"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate('/contact')}
            >
              <span>Check Project Eligibility</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* SERVICE 03: NRI Services (White + Blue Side Accent) */}
      <section
        ref={setRowRef('nri')}
        data-service-id="nri"
        data-visible={!!visibleRows['nri']}
        className="b360-srv-row b360-srv-white"
      >
        <div className="b360-srv-container">
          <div className="b360-srv-copy b360-srv-copy-accent">
            <span className="b360-srv-num">03 · NRI HELP DESK</span>
            <h2 className="b360-srv-heading">NRI Services</h2>
            <p className="b360-srv-desc">
              Buying a home in Hyderabad from the US, UK, UAE, or Singapore? You
              don&apos;t need to fly down for every step. We do live video site
              tours and guide you on NRE/NRO accounts and Power of Attorney.
            </p>
            <ul className="b360-srv-list">
              <li>Live HD video walkthroughs and construction progress updates</li>
              <li>Simple guidance on NRE/NRO payments and tax rules</li>
              <li>Help with Power of Attorney and remote property registration</li>
            </ul>
            <button
              type="button"
              className="b360-btn-primary"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate('/about')}
            >
              <span>Meet Our Hyderabad Desk</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Global Cross-Border Conduit & FEMA Verification SVG */}
          <div className="b360-srv-visual">
            <svg
              viewBox="0 0 500 340"
              className="b360-srv-svg b360-srv-svg-shadow"
              role="img"
              aria-label="NRI cross-border real estate advisory network converging on Hyderabad"
            >
              <rect width="500" height="340" rx="20" fill="#FFFFFF" />

              {/* Subtle Latitude/Longitude Projection */}
              <g stroke="#E2E8F0" strokeWidth="0.9" fill="none">
                <ellipse cx="250" cy="170" rx="210" ry="125" />
                <ellipse cx="250" cy="170" rx="135" ry="125" />
                <ellipse cx="250" cy="170" rx="58" ry="125" />
                <line x1="40" y1="170" x2="460" y2="170" />
                <line x1="66" y1="108" x2="434" y2="108" />
                <line x1="66" y1="232" x2="434" y2="232" />
              </g>

              {/* Cross-Border Arcs converging on Hyderabad (290, 178) */}
              <g fill="none" stroke="#103492" strokeOpacity="0.22" strokeWidth="1.5">
                <path d="M92 104 Q190 60 290 178" />
                <path d="M168 82 Q235 90 290 178" />
                <path d="M222 146 Q256 142 290 178" />
                <path d="M398 228 Q345 215 290 178" />
              </g>
              <g fill="none" stroke="#103492" strokeWidth="2.2" strokeDasharray="6 14" strokeLinecap="round">
                <path d="M92 104 Q190 60 290 178" className="b360-svg-flow" />
                <path d="M168 82 Q235 90 290 178" className="b360-svg-flow b360-flow-d1" />
                <path d="M222 146 Q256 142 290 178" className="b360-svg-flow b360-flow-d2" />
                <path d="M398 228 Q345 215 290 178" className="b360-svg-flow b360-flow-d3" />
              </g>

              {/* Global Hub Pills */}
              {[
                { x: 64, y: 88, label: 'USA' },
                { x: 144, y: 66, label: 'UK' },
                { x: 196, y: 130, label: 'UAE' },
                { x: 376, y: 212, label: 'SGP' },
              ].map((hub) => (
                <g key={hub.label} className="b360-svg-node">
                  <rect x={hub.x} y={hub.y} width="48" height="24" rx="12" fill="#09090B" />
                  <text x={hub.x + 24} y={hub.y + 15.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                    {hub.label}
                  </text>
                </g>
              ))}

              {/* Hyderabad Target Node */}
              <circle cx="290" cy="178" r="24" fill="none" stroke="#103492" strokeWidth="1.6" className="b360-svg-pulse-ring" />
              <circle cx="290" cy="178" r="10" fill="#103492" stroke="#FFFFFF" strokeWidth="2.5" />
              <rect x="242" y="198" width="96" height="22" rx="11" fill="#103492" />
              <text x="290" y="212.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
                HYDERABAD HQ
              </text>

              {/* Bottom Compliance Tags */}
              <rect x="28" y="282" width="138" height="32" rx="10" fill="#F0F5FF" />
              <text x="97" y="302" textAnchor="middle" fontSize="10" fontWeight="700" fill="#103492">
                FEMA &amp; NRE/NRO READY
              </text>
              <rect x="180" y="282" width="142" height="32" rx="10" fill="#F0F5FF" />
              <text x="251" y="302" textAnchor="middle" fontSize="10" fontWeight="700" fill="#103492">
                REMOTE POA EXECUTION
              </text>
              <rect x="336" y="282" width="136" height="32" rx="10" fill="#F0F5FF" />
              <text x="404" y="302" textAnchor="middle" fontSize="10" fontWeight="700" fill="#103492">
                LIVE VIDEO TOURS
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* SERVICE 04: Interior Design Services (White #FFFFFF) */}
      <section
        ref={setRowRef('interiors')}
        data-service-id="interiors"
        data-visible={!!visibleRows['interiors']}
        className="b360-srv-row b360-srv-white"
      >
        <div className="b360-srv-container b360-srv-reversed">
          <div className="b360-srv-visual">
            <svg viewBox="0 0 500 340" className="b360-srv-svg b360-srv-svg-shadow" aria-hidden="true">
              <defs>
                <pattern id="srv-int-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" strokeWidth="0.9" />
                </pattern>
                <linearGradient id="srv-int-scan" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#103492" stopOpacity="0" />
                  <stop offset="50%" stopColor="#103492" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#103492" stopOpacity="0" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="500" height="340" rx="20" fill="#FFFFFF" />
              <rect x="16" y="16" width="468" height="308" rx="14" fill="url(#srv-int-grid)" stroke="#E2E8F0" strokeWidth="1" />

              {/* Header Bar */}
              <rect x="34" y="30" width="432" height="36" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
              <text x="48" y="52" fontSize="10.5" fontWeight="700" fill="#09090B" letterSpacing="0.06em">
                SPATIAL &amp; MATERIAL SPECIFICATION · TURNKEY STUDIO
              </text>
              <rect x="376" y="38" width="78" height="20" rx="10" fill="#103492" fillOpacity="0.1" />
              <text x="415" y="51.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#103492">
                3D + BOQ READY
              </text>

              {/* Left Panel: Architectural Interior Floorplan */}
              <rect x="34" y="80" width="252" height="226" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

              {/* Outer structural walls */}
              <rect x="52" y="102" width="216" height="162" fill="#F8FAFC" stroke="#09090B" strokeWidth="2.2" />

              {/* Internal room partitions */}
              <line x1="158" y1="102" x2="158" y2="202" stroke="#09090B" strokeWidth="1.6" />
              <line x1="52" y1="202" x2="210" y2="202" stroke="#09090B" strokeWidth="1.6" />
              <line x1="210" y1="202" x2="210" y2="264" stroke="#09090B" strokeWidth="1.6" />

              {/* Door swing arcs */}
              <path d="M 158 176 A 20 20 0 0 1 178 196" fill="none" stroke="#103492" strokeWidth="1" strokeDasharray="3 2" />
              <path d="M 118 202 A 18 18 0 0 0 136 220" fill="none" stroke="#103492" strokeWidth="1" strokeDasharray="3 2" />

              {/* Living lounge & sofa outline */}
              <rect x="64" y="114" width="62" height="22" rx="3" fill="#FFFFFF" stroke="#103492" strokeWidth="1.2" />
              <rect x="76" y="146" width="38" height="18" rx="2" fill="#103492" fillOpacity="0.08" stroke="#94A3B8" strokeWidth="1" />
              <text x="104" y="186" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#64748B" letterSpacing="0.06em">
                LIVING LOUNGE
              </text>

              {/* Master Suite & Bed outline */}
              <rect x="176" y="114" width="76" height="52" rx="3" fill="#FFFFFF" stroke="#103492" strokeWidth="1.2" />
              <rect x="184" y="118" width="26" height="14" rx="2" fill="#103492" fillOpacity="0.12" />
              <rect x="218" y="118" width="26" height="14" rx="2" fill="#103492" fillOpacity="0.12" />
              <text x="214" y="186" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#64748B" letterSpacing="0.06em">
                MASTER SUITE
              </text>

              {/* Modular Kitchen Island */}
              <rect x="66" y="216" width="108" height="14" rx="2" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.1" />
              <rect x="84" y="238" width="66" height="14" rx="2" fill="#103492" fillOpacity="0.1" stroke="#103492" strokeWidth="1.1" />
              <text x="128" y="258" textAnchor="middle" fontSize="8" fontWeight="700" fill="#64748B" letterSpacing="0.05em">
                MODULAR KITCHEN
              </text>

              {/* Dimension callout line */}
              <line x1="52" y1="282" x2="268" y2="282" stroke="#103492" strokeWidth="1" />
              <line x1="52" y1="278" x2="52" y2="286" stroke="#103492" strokeWidth="1" />
              <line x1="268" y1="278" x2="268" y2="286" stroke="#103492" strokeWidth="1" />
              <rect x="122" y="275" width="76" height="14" rx="4" fill="#FFFFFF" />
              <text x="160" y="285" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#103492">
                2,480 SQ. FT.
              </text>

              {/* Animated Blueprint Scan Beam */}
              <rect x="52" y="102" width="26" height="162" fill="url(#srv-int-scan)" className="b360-srv-floor-scan" />

              {/* Lighting / Acoustic Focal Nodes */}
              <circle cx="95" cy="155" r="4.5" fill="#103492" className="b360-svg-node" />
              <circle cx="214" cy="148" r="4.5" fill="#103492" className="b360-svg-node b360-node-2" />
              <circle cx="117" cy="245" r="4.5" fill="#103492" className="b360-svg-node b360-node-3" />

              {/* Right Panel: Curated Material Palette & Milestones */}
              <rect x="302" y="80" width="164" height="226" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
              <text x="318" y="102" fontSize="9.5" fontWeight="700" fill="#64748B" letterSpacing="0.07em">
                MATERIAL BOARD
              </text>

              {/* Swatch 1 */}
              <rect x="318" y="114" width="132" height="32" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
              <rect x="326" y="121" width="18" height="18" rx="4" fill="#785A40" />
              <text x="352" y="129" fontSize="9.5" fontWeight="700" fill="#09090B">Walnut Veneer</text>
              <text x="352" y="140" fontSize="8" fill="#64748B">Fluted Millwork</text>

              {/* Swatch 2 */}
              <rect x="318" y="154" width="132" height="32" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
              <rect x="326" y="161" width="18" height="18" rx="4" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8" />
              <text x="352" y="169" fontSize="9.5" fontWeight="700" fill="#09090B">Italian Marble</text>
              <text x="352" y="180" fontSize="8" fill="#64748B">Statuario Honed</text>

              {/* Swatch 3 */}
              <rect x="318" y="194" width="132" height="32" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
              <rect x="326" y="201" width="18" height="18" rx="4" fill="#103492" />
              <text x="352" y="209" fontSize="9.5" fontWeight="700" fill="#09090B">Architectural LED</text>
              <text x="352" y="220" fontSize="8" fill="#64748B">3000K Cove Dimming</text>

              {/* Turnkey Handover Status Pill */}
              <rect x="318" y="238" width="132" height="52" rx="8" fill="#103492" fillOpacity="0.06" stroke="#103492" strokeOpacity="0.25" strokeWidth="1" />
              <circle cx="336" cy="256" r="8" fill="#103492" />
              <path d="M332 256 L335 259 L340 253" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" className="b360-hicon-check" />
              <text x="350" y="259" fontSize="9.5" fontWeight="700" fill="#103492">60-Day Handover</text>
              <text x="328" y="278" fontSize="8.5" fontWeight="600" fill="#09090B">
                10-Year Modular Warranty
              </text>
            </svg>
          </div>

          <div className="b360-srv-copy b360-srv-copy-accent">
            <span className="b360-srv-num">04 · HOME INTERIORS</span>
            <h2 className="b360-srv-heading">Interior Design Services</h2>
            <p className="b360-srv-desc">
              Turn your bare-shell flat, villa, or office into a warm, move-in
              ready space. Our team handles room planning, 3D designs, material
              choices, and full execution under one roof.
            </p>
            <ul className="b360-srv-list">
              <li>Smart room layouts, false ceilings, and lighting plans</li>
              <li>Custom modular kitchens, wardrobes, and woodwork</li>
              <li>On-time turnkey work with clear pricing and warranty</li>
            </ul>
            <button
              type="button"
              className="b360-btn-primary"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate('/contact')}
            >
              <span>Book Interior Consultation</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* SERVICE 05: After Sales Assistance (White #FFFFFF) */}
      <section
        ref={setRowRef('after-sales')}
        data-service-id="after-sales"
        data-visible={!!visibleRows['after-sales']}
        className="b360-srv-row b360-srv-white"
      >
        <div className="b360-srv-container">
          <div className="b360-srv-copy b360-srv-copy-accent">
            <span className="b360-srv-num">05 · AFTER YOU BUY</span>
            <h2 className="b360-srv-heading">After Sales Assistance</h2>
            <p className="b360-srv-desc">
              Our help doesn&apos;t stop once you book your home. We stay with
              you through builder milestones, property registration, pre-handover
              quality checks, and renting or reselling later.
            </p>
            <ul className="b360-srv-list">
              <li>Agreement review, stamp duty, and registration coordination</li>
              <li>Room-by-room quality check before you take the keys</li>
              <li>Help with finding tenants or reselling when you are ready</li>
            </ul>
            <button
              type="button"
              className="b360-btn-primary"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate('/contact')}
            >
              <span>Speak With a Consultant</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Post-Purchase Ownership Lifecycle & Snag Inspection SVG */}
          <div className="b360-srv-visual">
            <svg
              viewBox="0 0 500 340"
              className="b360-srv-svg b360-srv-svg-shadow"
              role="img"
              aria-label="After sales ownership lifecycle and handover inspection timeline"
            >
              <rect width="500" height="340" rx="20" fill="#F8FAFC" />
              <rect x="22" y="22" width="456" height="296" rx="16" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />

              <text x="42" y="52" fontSize="10" fontWeight="700" fill="#103492" letterSpacing="0.08em">
                OWNERSHIP LIFECYCLE SUPPORT
              </text>
              <text x="42" y="74" fontSize="18" fontWeight="700" fill="#09090B">
                From Allotment to Leasing
              </text>

              {/* Progress Spine */}
              <line x1="68" y1="120" x2="432" y2="120" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
              <line
                x1="68"
                y1="120"
                x2="432"
                y2="120"
                stroke="#103492"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="364"
                className="b360-srv-timeline-draw"
              />

              {/* 4 Lifecycle Milestones */}
              {[
                { x: 68, title: 'Allotment', sub: 'Agreement' },
                { x: 189, title: 'Registration', sub: 'Stamp Duty' },
                { x: 310, title: 'Snag Audit', sub: 'Quality Check' },
                { x: 432, title: 'Handover', sub: 'Key & Leasing' },
              ].map((m, idx) => (
                <g key={m.title}>
                  <circle cx={m.x} cy="120" r="14" fill="#103492" />
                  <path
                    d={`M${m.x - 4.5} 120 L${m.x - 1} 123.5 L${m.x + 5} 116.5`}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <text x={m.x} y="152" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#09090B">
                    {m.title}
                  </text>
                  <text x={m.x} y="166" textAnchor="middle" fontSize="9.5" fontWeight="500" fill="#52525B">
                    {m.sub}
                  </text>
                  {idx === 3 && (
                    <circle cx={m.x} cy="120" r="20" fill="none" stroke="#103492" strokeWidth="1.4" className="b360-svg-pulse-ring" />
                  )}
                </g>
              ))}

              {/* Architectural Inspection Blueprint Card */}
              <rect x="42" y="192" width="416" height="104" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
              {/* Mini floorplan schematic */}
              <g transform="translate(58, 208)" stroke="#09090B" strokeWidth="1.3" fill="none">
                <rect x="0" y="0" width="94" height="70" rx="4" fill="#FFFFFF" />
                <line x1="46" y1="0" x2="46" y2="44" />
                <line x1="0" y1="44" x2="94" y2="44" />
                <line x1="60" y1="44" x2="60" y2="70" />
                <line x1="0" y1="12" x2="94" y2="12" stroke="#103492" strokeWidth="1.8" className="b360-srv-floor-scan" />
              </g>

              <text x="172" y="224" fontSize="12" fontWeight="700" fill="#09090B">
                Pre-Handover Technical &amp; Legal Audit
              </text>
              <text x="172" y="244" fontSize="10.5" fill="#52525B">
                • Carpet area &amp; finishing checklist before possession
              </text>
              <text x="172" y="261" fontSize="10.5" fill="#52525B">
                • Mutation, electricity &amp; society onboarding support
              </text>
              <text x="172" y="278" fontSize="10.5" fill="#103492" fontWeight="600">
                • Dedicated resale &amp; corporate leasing desk
              </text>
            </svg>
          </div>
        </div>
      </section>

      {/* Services FAQ Block */}
      <section className="b360-faq-section" aria-labelledby="services-faq-heading">
        <div className="b360-faq-inner">
          <div className="b360-faq-head">
            <div>
              <span className="b360-pb-section-kicker">SERVICE QUESTIONS</span>
              <h2 id="services-faq-heading" className="b360-section-heading">
                Questions About Our Real Estate Services in Hyderabad
              </h2>
            </div>
            <button
              type="button"
              className="b360-btn-primary"
              onClick={() => onNavigate('/contact')}
            >
              <span>Book a Free Call</span>
            </button>
          </div>

          <div className="b360-faq-list">
            {[
              {
                q: 'Do I pay extra for home loan or after-sales help?',
                a: 'No. Our property advice, site visits, home loan comparisons, and registration support come with zero buyer brokerage.',
              },
              {
                q: 'Can you help if I visit a project and don’t like it?',
                a: 'Yes. If a project does not feel right, we quickly pick fresh options that match your budget and commute without pushing you.',
              },
              {
                q: 'How do NRIs book a property in Hyderabad through Bridl360?',
                a: 'We arrange live video tours, share RERA papers online, and help you complete Power of Attorney and bank paperwork remotely.',
              },
              {
                q: 'Do I have to take your interior design service when I buy a flat?',
                a: 'Not at all. Our interior design service is completely optional and available whenever you are ready to furnish your home.',
              },
            ].map((item) => (
              <div key={item.q} className="b360-faq-item is-open">
                <div className="b360-faq-q" style={{ cursor: 'default' }}>
                  <span>{item.q}</span>
                </div>
                <p className="b360-faq-a">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
