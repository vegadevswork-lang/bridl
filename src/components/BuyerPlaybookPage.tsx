import { useState } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';

interface BuyerPlaybookPageProps {
  onNavigate: (path: string) => void;
}

type AreaLayer = 'carpet' | 'builtup' | 'super';
type JargonCategory = 'all' | 'area' | 'legal' | 'pricing';

interface JargonCard {
  id: string;
  term: string;
  category: Exclude<JargonCategory, 'all'>;
  categoryLabel: string;
  builderPitch: string;
  realityCheck: string;
  ruleOfThumb: string;
}

const AREA_LAYERS: Record<
  AreaLayer,
  {
    label: string;
    pct: string;
    summary: string;
    includes: string[];
  }
> = {
  carpet: {
    label: 'Carpet Area (RERA)',
    pct: '~68–72%',
    summary:
      'The actual wall-to-wall usable floor space inside your home where you can lay a carpet.',
    includes: [
      'Living room, bedrooms, kitchen & internal bathrooms',
      'Internal partition walls (included under RERA)',
      'Excludes external walls, balconies & common corridors',
    ],
  },
  builtup: {
    label: 'Built-Up Area',
    pct: '~80–85%',
    summary:
      'Carpet area plus the thickness of outer perimeter walls and exclusive balconies/utility areas.',
    includes: [
      'Everything inside Carpet Area',
      'Exterior structural wall thickness (~8–10%)',
      'Private balconies, sit-outs & utility shafts',
    ],
  },
  super: {
    label: 'Super Built-Up (Saleable)',
    pct: '100% Quoted',
    summary:
      'What brochures advertise: Built-up area + your proportional share of lobbies, lifts, stairs & clubhouse.',
    includes: [
      'Built-up area of your apartment',
      'Corridors, elevator shafts, refuge floors & staircases',
      'Clubhouse, security cabin & amenity loading (25%–38%)',
    ],
  },
};

const JARGON_CARDS: JargonCard[] = [
  {
    id: 'carpet-vs-sba',
    term: 'Super Built-Up vs. Carpet Area',
    category: 'area',
    categoryLabel: 'AREA & MEASUREMENT',
    builderPitch: '"It is a spacious 2,100 sq. ft. 3 BHK at just ₹8,500/sq. ft."',
    realityCheck:
      'With 32% loading, your actual usable Carpet Area is only ~1,428 sq. ft. — meaning your true cost is ₹12,500 per usable sq. ft.',
    ruleOfThumb: 'Always compare RERA Carpet Area',
  },
  {
    id: 'loading-factor',
    term: 'Loading Factor (%)',
    category: 'area',
    categoryLabel: 'AREA & MEASUREMENT',
    builderPitch: '"Standard luxury loading applies for our grand clubhouse & sky-deck."',
    realityCheck:
      'Loading is the gap between Super Built-Up and Carpet Area. Anything above 30–32% means you are paying heavily for corridors instead of living space.',
    ruleOfThumb: 'Target loading ≤ 28%–30%',
  },
  {
    id: 'uds',
    term: 'UDS (Undivided Share of Land)',
    category: 'legal',
    categoryLabel: 'LEGAL & RERA',
    builderPitch: '"High-rise towers give you sky views; land share doesn’t matter."',
    realityCheck:
      'UDS is the exact sq. yards of land legally registered in your name. Over 20–30 years, land appreciates — concrete depreciates. Higher UDS protects long-term resale.',
    ruleOfThumb: 'Check UDS sq. yds in Sale Deed',
  },
  {
    id: 'oc-vs-cc',
    term: 'OC vs. CC (Occupancy & Completion)',
    category: 'legal',
    categoryLabel: 'LEGAL & RERA',
    builderPitch: '"Tower is ready for interiors — you can take possession next month!"',
    realityCheck:
      'Without an Occupancy Certificate (OC) from HMDA/GHMC, water/power connections remain temporary and banks/resale buyers treat the flat as unapproved.',
    ruleOfThumb: 'Never move in without OC',
  },
  {
    id: 'gst-trap',
    term: 'GST: Under-Construction vs. Ready',
    category: 'pricing',
    categoryLabel: 'PRICING & TAXES',
    builderPitch: '"All-inclusive base price! Taxes are standard government norms."',
    realityCheck:
      'Under-construction homes attract 5% GST (no ITC) on top of base + PLC + floor rise. Ready-to-move homes with an OC attract 0% GST.',
    ruleOfThumb: 'Factor 5% GST + ~7.6% Stamp Duty',
  },
  {
    id: 'plc-floor-rise',
    term: 'PLC, Corner & Floor-Rise Charges',
    category: 'pricing',
    categoryLabel: 'PRICING & TAXES',
    builderPitch: '"Starting from ₹8,200/sq. ft.!"',
    realityCheck:
      'Base price applies only to lower floors facing internal blocks. East-facing, corner, park-view PLC, and ₹25–₹50/sq. ft. per floor rise can add ₹15–25 Lakhs.',
    ruleOfThumb: 'Ask for the All-Inclusive Cost Sheet',
  },
  {
    id: 'eoi-allotment',
    term: 'EOI vs. Allotment Letter',
    category: 'legal',
    categoryLabel: 'LEGAL & RERA',
    builderPitch: '"Pay ₹5 Lakhs EOI today to lock pre-launch pricing before RERA!"',
    realityCheck:
      'An Expression of Interest (EOI) is non-binding without a RERA number. Ensure the project has an active TS-RERA ID and refund terms in writing.',
    ruleOfThumb: 'Verify TS-RERA ID before token',
  },
  {
    id: 'carpet-to-cost',
    term: 'Clubhouse & Corpus Fund',
    category: 'pricing',
    categoryLabel: 'PRICING & TAXES',
    builderPitch: '"One-time nominal amenity & society charges at handover."',
    realityCheck:
      'Amenity charges (₹3–6L), 24-month advance maintenance, and Corpus Fund are often excluded from loan eligibility and must be paid out of pocket.',
    ruleOfThumb: 'Budget 4%–5% extra for handover',
  },
];

const SITE_VISIT_CHECKLIST = [
  { id: 'rera', text: 'Verify TS-RERA Registration Number & approved floorplan' },
  { id: 'carpet', text: 'Ask for exact RERA Carpet Area in sq. ft. (not just Super Built-Up)' },
  { id: 'cost-sheet', text: 'Get a written All-Inclusive Cost Sheet (PLC + Floor Rise + GST + Corpus)' },
  { id: 'uds', text: 'Confirm Undivided Share of Land (UDS) in sq. yards' },
  { id: 'oc-timeline', text: 'Check RERA possession date & penalty clause for delays' },
];

export function BuyerPlaybookPage({ onNavigate }: BuyerPlaybookPageProps) {
  const [activeLayer, setActiveLayer] = useState<AreaLayer>('carpet');
  const [quotedSba, setQuotedSba] = useState(2000);
  const [loadingPct, setLoadingPct] = useState(30);
  const [quotedRate, setQuotedRate] = useState(8500);
  const [jargonFilter, setJargonFilter] = useState<JargonCategory>('all');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    rera: true,
    carpet: true,
  });

  const actualCarpet = Math.round(quotedSba * (1 - loadingPct / 100));
  const totalBaseCost = quotedSba * quotedRate;
  const trueCostPerCarpetSqFt = actualCarpet > 0 ? Math.round(totalBaseCost / actualCarpet) : 0;
  const effectivePremiumPct =
    quotedRate > 0 ? Math.round(((trueCostPerCarpetSqFt - quotedRate) / quotedRate) * 100) : 0;

  const filteredJargon =
    jargonFilter === 'all'
      ? JARGON_CARDS
      : JARGON_CARDS.filter((item) => item.category === jargonFilter);

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = SITE_VISIT_CHECKLIST.filter((c) => checkedItems[c.id]).length;

  return (
    <div className="b360-pb-page">
      {/* Hero */}
      <section className="b360-pb-hero">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/playbook" onNavigate={onNavigate} />

        <div className="b360-pb-hero-inner">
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
            <span>Buyer Playbook</span>
          </div>

          <span className="b360-pb-kicker">INTERACTIVE BUYER INTEL · ZERO FLUFF</span>
          <h1 className="b360-pb-title">
            Decode Real Estate Jargon Before You Sign Anything.
          </h1>
          <p className="b360-pb-sub">
            Builders quote Super Built-Up sq. ft. — but you live in Carpet Area.
            Use our interactive floorplan X-ray and myth-vs-reality decoder to
            spot pricing gimmicks in 60 seconds.
          </p>
        </div>
      </section>

      <main className="b360-pb-main">
        {/* MODULE 1: Interactive Floorplan X-Ray + Reality-Check Calculator */}
        <section className="b360-pb-xray-card" aria-label="Interactive Carpet Area X-Ray">
          <div className="b360-pb-xray-head">
            <div>
              <span className="b360-pb-section-kicker">01 · INTERACTIVE FLOORPLAN X-RAY</span>
              <h2 className="b360-pb-section-title">
                What You&apos;re Quoted vs. What You Actually Get
              </h2>
            </div>

            <div className="b360-pb-layer-tabs" role="tablist" aria-label="Area measurement layers">
              {(['carpet', 'builtup', 'super'] as AreaLayer[]).map((layer) => (
                <button
                  key={layer}
                  type="button"
                  role="tab"
                  aria-selected={activeLayer === layer}
                  className={`b360-pb-layer-tab ${activeLayer === layer ? 'is-active' : ''}`}
                  onClick={() => setActiveLayer(layer)}
                >
                  {AREA_LAYERS[layer].label}
                </button>
              ))}
            </div>
          </div>

          <div className="b360-pb-xray-grid">
            {/* Left: Interactive Architectural Floorplan SVG */}
            <div className="b360-pb-svg-wrap">
              <svg viewBox="0 0 520 340" className="b360-pb-svg" role="img" aria-label="Interactive apartment floorplan showing Carpet, Built-up, and Super Built-up areas">
                <defs>
                  <pattern id="pb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F1F5F9" strokeWidth="1" />
                  </pattern>
                </defs>

                <rect width="520" height="340" rx="18" fill="#FFFFFF" />
                <rect x="14" y="14" width="492" height="312" rx="12" fill="url(#pb-grid)" stroke="#E2E8F0" strokeWidth="1" />

                {/* Super Built-up Outer Zone (Corridor + Lobby + Clubhouse Loading) */}
                <rect
                  x="32"
                  y="32"
                  width="456"
                  height="276"
                  rx="10"
                  fill={activeLayer === 'super' ? '#103492' : '#F8FAFC'}
                  fillOpacity={activeLayer === 'super' ? 0.14 : 1}
                  stroke={activeLayer === 'super' ? '#103492' : '#CBD5E1'}
                  strokeWidth={activeLayer === 'super' ? 2 : 1.2}
                  strokeDasharray={activeLayer === 'super' ? 'none' : '5 4'}
                />
                <text
                  x="46"
                  y="52"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={activeLayer === 'super' ? '#103492' : '#64748B'}
                  letterSpacing="0.06em"
                >
                  COMMON CORRIDOR · LIFT LOBBY · CLUBHOUSE LOADING (~28–35%)
                </text>

                {/* Built-up Zone (Exterior Walls + Balcony) */}
                <rect
                  x="48"
                  y="68"
                  width="424"
                  height="224"
                  rx="6"
                  fill={activeLayer === 'builtup' ? '#103492' : '#FFFFFF'}
                  fillOpacity={activeLayer === 'builtup' ? 0.16 : 1}
                  stroke={activeLayer === 'builtup' ? '#103492' : '#09090B'}
                  strokeWidth={activeLayer === 'builtup' ? 2.8 : 2}
                />

                {/* Balcony Strip on Right */}
                <rect
                  x="398"
                  y="74"
                  width="68"
                  height="212"
                  rx="3"
                  fill={activeLayer === 'builtup' || activeLayer === 'super' ? '#103492' : '#F8FAFC'}
                  fillOpacity={activeLayer === 'builtup' ? 0.28 : activeLayer === 'super' ? 0.15 : 1}
                  stroke="#94A3B8"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <text
                  x="432"
                  y="180"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill={activeLayer === 'builtup' ? '#103492' : '#64748B'}
                  transform="rotate(-90 432 180)"
                  letterSpacing="0.08em"
                >
                  BALCONY &amp; WALLS
                </text>

                {/* Carpet Area Rooms (Usable Indoor Floor) */}
                <g>
                  {/* Living + Dining */}
                  <rect
                    x="56"
                    y="76"
                    width="186"
                    height="122"
                    rx="4"
                    fill={activeLayer === 'carpet' || activeLayer === 'builtup' || activeLayer === 'super' ? '#103492' : '#FFFFFF'}
                    fillOpacity={activeLayer === 'carpet' ? 0.18 : 0.08}
                    stroke={activeLayer === 'carpet' ? '#103492' : '#CBD5E1'}
                    strokeWidth={activeLayer === 'carpet' ? 1.8 : 1}
                  />
                  <text x="149" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#09090B">
                    Living &amp; Dining
                  </text>
                  <text x="149" y="150" textAnchor="middle" fontSize="9.5" fill="#103492" fontWeight="600">
                    Usable Carpet Zone
                  </text>

                  {/* Master Bedroom */}
                  <rect
                    x="250"
                    y="76"
                    width="140"
                    height="122"
                    rx="4"
                    fill="#103492"
                    fillOpacity={activeLayer === 'carpet' ? 0.18 : 0.08}
                    stroke={activeLayer === 'carpet' ? '#103492' : '#CBD5E1'}
                    strokeWidth={activeLayer === 'carpet' ? 1.8 : 1}
                  />
                  <text x="320" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#09090B">
                    Master Suite
                  </text>
                  <text x="320" y="150" textAnchor="middle" fontSize="9.5" fill="#103492" fontWeight="600">
                    Usable Carpet Zone
                  </text>

                  {/* Kitchen */}
                  <rect
                    x="56"
                    y="206"
                    width="124"
                    height="78"
                    rx="4"
                    fill="#103492"
                    fillOpacity={activeLayer === 'carpet' ? 0.18 : 0.08}
                    stroke={activeLayer === 'carpet' ? '#103492' : '#CBD5E1'}
                    strokeWidth={activeLayer === 'carpet' ? 1.8 : 1}
                  />
                  <text x="118" y="248" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#09090B">
                    Kitchen
                  </text>

                  {/* Bedroom 2 */}
                  <rect
                    x="188"
                    y="206"
                    width="202"
                    height="78"
                    rx="4"
                    fill="#103492"
                    fillOpacity={activeLayer === 'carpet' ? 0.18 : 0.08}
                    stroke={activeLayer === 'carpet' ? '#103492' : '#CBD5E1'}
                    strokeWidth={activeLayer === 'carpet' ? 1.8 : 1}
                  />
                  <text x="289" y="248" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#09090B">
                    Bedroom 2 &amp; Bath
                  </text>
                </g>
              </svg>

              {/* Layer Details */}
              <div className="b360-pb-layer-info">
                <div className="b360-pb-layer-badge-row">
                  <strong>{AREA_LAYERS[activeLayer].label}</strong>
                  <span>{AREA_LAYERS[activeLayer].pct}</span>
                </div>
                <p>{AREA_LAYERS[activeLayer].summary}</p>
                <ul>
                  {AREA_LAYERS[activeLayer].includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Live "Builder Quote Reality-Check" Simulator */}
            <div className="b360-pb-sim-box">
              <span className="b360-pb-sim-kicker">LIVE REALITY-CHECK SIMULATOR</span>
              <h3 className="b360-pb-sim-title">Test a Builder&apos;s Sq. Ft. Quote</h3>

              <div className="b360-pb-sim-field">
                <div className="b360-pb-sim-head">
                  <label htmlFor="pb-sba">Builder Quoted Super Built-Up</label>
                  <strong>{quotedSba.toLocaleString('en-IN')} sq. ft.</strong>
                </div>
                <input
                  id="pb-sba"
                  type="range"
                  className="b360-emi-slider"
                  min={1000}
                  max={5000}
                  step={50}
                  value={quotedSba}
                  onChange={(e) => setQuotedSba(Number(e.target.value))}
                />
              </div>

              <div className="b360-pb-sim-field">
                <div className="b360-pb-sim-head">
                  <label htmlFor="pb-load">Loading Factor</label>
                  <strong>{loadingPct}%</strong>
                </div>
                <input
                  id="pb-load"
                  type="range"
                  className="b360-emi-slider"
                  min={18}
                  max={42}
                  step={1}
                  value={loadingPct}
                  onChange={(e) => setLoadingPct(Number(e.target.value))}
                />
              </div>

              <div className="b360-pb-sim-field">
                <div className="b360-pb-sim-head">
                  <label htmlFor="pb-rate">Advertised Base Rate</label>
                  <strong>₹{quotedRate.toLocaleString('en-IN')} / sq. ft.</strong>
                </div>
                <input
                  id="pb-rate"
                  type="range"
                  className="b360-emi-slider"
                  min={5000}
                  max={18000}
                  step={250}
                  value={quotedRate}
                  onChange={(e) => setQuotedRate(Number(e.target.value))}
                />
              </div>

              <div className="b360-pb-sim-result">
                <div className="b360-pb-sim-stat">
                  <span>Actual Usable Carpet Area</span>
                  <strong>{actualCarpet.toLocaleString('en-IN')} sq. ft.</strong>
                </div>
                <div className="b360-pb-sim-stat">
                  <span>True Cost / Usable Sq. Ft.</span>
                  <strong className="is-blue">
                    ₹{trueCostPerCarpetSqFt.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

              <p className="b360-pb-sim-alert">
                At {loadingPct}% loading, you lose{' '}
                <strong>{(quotedSba - actualCarpet).toLocaleString('en-IN')} sq. ft.</strong> to
                common spaces — making your real price per usable sq. ft.{' '}
                <strong>+{effectivePremiumPct}% higher</strong> than the brochure rate.
              </p>
            </div>
          </div>
        </section>

        {/* MODULE 2: Builder Jargon Decoder (Myth vs Reality Cards) */}
        <section className="b360-pb-decoder" aria-label="Real Estate Jargon Decoder">
          <div className="b360-pb-decoder-head">
            <div>
              <span className="b360-pb-section-kicker">02 · BUILDER JARGON DECODER</span>
              <h2 className="b360-pb-section-title">
                What Sales Offices Say vs. What Actually Matters
              </h2>
            </div>

            <div className="b360-pb-filter-pills">
              {[
                { key: 'all', label: 'All Terms' },
                { key: 'area', label: 'Area & Sq. Ft.' },
                { key: 'legal', label: 'Legal & RERA' },
                { key: 'pricing', label: 'Pricing & Taxes' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`b360-emi-preset-btn ${jargonFilter === tab.key ? 'is-active' : ''}`}
                  onClick={() => setJargonFilter(tab.key as JargonCategory)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="b360-pb-cards-grid">
            {filteredJargon.map((card) => (
              <article key={card.id} className="b360-pb-jargon-card">
                <div className="b360-pb-card-top">
                  <span className="b360-pb-card-cat">{card.categoryLabel}</span>
                  <span className="b360-pb-card-rule">{card.ruleOfThumb}</span>
                </div>
                <h3 className="b360-pb-card-title">{card.term}</h3>

                <div className="b360-pb-pitch-box">
                  <span className="b360-pb-box-label">WHAT BUILDERS SAY</span>
                  <p>{card.builderPitch}</p>
                </div>

                <div className="b360-pb-truth-box">
                  <span className="b360-pb-box-label is-blue">WHAT ACTUALLY MATTERS</span>
                  <p>{card.realityCheck}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* MODULE 3: 5-Point Site Visit Pocket Checklist */}
        <section className="b360-pb-checklist-card" aria-label="Site Visit Checklist">
          <div className="b360-pb-checklist-left">
            <span className="b360-pb-section-kicker">03 · POCKET SITE-VISIT CHECKLIST</span>
            <h2 className="b360-pb-section-title">
              5 Questions to Ask Before Paying Any Token
            </h2>
            <p className="b360-pb-checklist-sub">
              Keep this open during your builder site visit ({completedCount}/
              {SITE_VISIT_CHECKLIST.length} verified).
            </p>
            <button
              type="button"
              className="b360-btn-primary"
              style={{ width: 'fit-content' }}
              onClick={() => onNavigate('/contact')}
            >
              <span>Review a Cost Sheet With Us</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="b360-pb-checklist-items">
            {SITE_VISIT_CHECKLIST.map((item) => {
              const checked = !!checkedItems[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`b360-pb-check-row ${checked ? 'is-checked' : ''}`}
                  onClick={() => toggleCheck(item.id)}
                >
                  <span className="b360-pb-check-box" aria-hidden="true">
                    {checked && (
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M2.5 7.2L5.5 10.2L11.5 3.8"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span>{item.text}</span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
