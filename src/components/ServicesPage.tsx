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
            End-to-End Real Estate Advisory, Engineered for Clarity.
          </h1>
          <p className="b360-services-sub">
            From your very first consultation in Hyderabad to home loan
            sanction, NRI cross-border execution, and post-handover support—every
            stage is handled under one roof.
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
            <span className="b360-srv-num">01 · CORE ADVISORY</span>
            <h2 className="b360-srv-heading">Real Estate Consulting</h2>
            <p className="b360-srv-desc">
              Hyderabad&apos;s market moves fast across dozens of micro-markets.
              Our consultants start by understanding your family needs, commute,
              and financial horizon—then benchmark projects on RERA standing,
              builder track record, and 5-year appreciation potential.
            </p>
            <ul className="b360-srv-list">
              <li>1-on-1 requirement discovery &amp; budget mapping</li>
              <li>Side-by-side comparison across 40+ Tier-1 developers</li>
              <li>Guided site tours &amp; direct builder pricing with 0% brokerage</li>
            </ul>
            <button
              type="button"
              className="b360-btn-primary"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate('/projects')}
            >
              <span>Explore Curated Projects</span>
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
            <span className="b360-srv-num">02 · FINANCING ADVISORY</span>
            <h2 className="b360-srv-heading">Home Loan Consultation</h2>
            <p className="b360-srv-desc">
              Securing the right interest rate and disbursement schedule matters
              as much as picking the right home. Our finance desk compares
              offers across India&apos;s top public and private banks to lock in
              your lowest ROI.
            </p>
            <ul className="b360-srv-list">
              <li>Multi-bank interest rate &amp; processing fee comparison</li>
              <li>Pre-sanction eligibility check before booking</li>
              <li>Doorstep documentation &amp; builder-linked disbursement coordination</li>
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
            <span className="b360-srv-num">03 · GLOBAL DESK</span>
            <h2 className="b360-srv-heading">NRI Services</h2>
            <p className="b360-srv-desc">
              Investing in Hyderabad from the US, UK, UAE, or Singapore
              shouldn&apos;t require multiple flights. Bridl360 acts as your
              on-ground fiduciary—conducting live video site walkthroughs,
              FEMA-compliant NRE/NRO structuring, and Power of Attorney execution.
            </p>
            <ul className="b360-srv-list">
              <li>Live HD video walkthroughs &amp; construction progress audits</li>
              <li>FEMA-compliant NRE/NRO banking &amp; repatriation guidance</li>
              <li>Digital Power of Attorney (POA) &amp; remote registration support</li>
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

      {/* SERVICE 04: After Sales Assistance (White #FFFFFF) */}
      <section
        ref={setRowRef('after-sales')}
        data-service-id="after-sales"
        data-visible={!!visibleRows['after-sales']}
        className="b360-srv-row b360-srv-white"
      >
        <div className="b360-srv-container b360-srv-reversed">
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

          <div className="b360-srv-copy b360-srv-copy-accent">
            <span className="b360-srv-num">04 · LIFECYCLE SUPPORT</span>
            <h2 className="b360-srv-heading">After Sales Assistance</h2>
            <p className="b360-srv-desc">
              Our relationship doesn&apos;t end when you sign the booking form.
              Bridl360 stays with you through construction milestones, property
              registration, pre-handover snag inspections, and post-possession
              leasing or resale.
            </p>
            <ul className="b360-srv-list">
              <li>Sale agreement review, stamp duty &amp; registration coordination</li>
              <li>Pre-possession quality &amp; carpet-area snag inspection</li>
              <li>Dedicated tenant placement &amp; portfolio exit advisory</li>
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
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
