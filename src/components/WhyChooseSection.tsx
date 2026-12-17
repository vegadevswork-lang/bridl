import { useEffect, useRef, useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { BlueSectionBackdrop } from './BlueSectionBackdrop';

interface StatItem {
  id: 'partners' | 'volume' | 'verified';
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
}

const STATS: StatItem[] = [
  {
    id: 'partners',
    target: 40,
    suffix: '+',
    label: 'Top Builder Partners',
    description:
      'We work directly with 40+ trusted builders in Hyderabad so you get first-hand unit choices.',
  },
  {
    id: 'volume',
    target: 1200,
    prefix: '₹',
    suffix: '+ Cr',
    label: 'Property Value Guided',
    description:
      'We have helped buyers and investors pick flats, villas, and offices worth over ₹1,200 Cr.',
  },
  {
    id: 'verified',
    target: 100,
    suffix: '%',
    label: 'RERA-Checked & Zero Fee',
    description:
      'RERA is the government rule that protects buyers. We check papers upfront and charge zero buyer brokerage.',
  },
];

function CardAnimatedSvg({ type }: { type: StatItem['id'] }) {
  if (type === 'partners') {
    return (
      <svg viewBox="0 0 320 150" className="b360-why-svg" aria-hidden="true">
        <defs>
          <radialGradient id="b360HubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#103492" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#103492" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle grid */}
        <g stroke="#103492" strokeOpacity="0.08" strokeWidth="1">
          <line x1="20" y1="38" x2="300" y2="38" strokeDasharray="3 5" />
          <line x1="20" y1="75" x2="300" y2="75" strokeDasharray="3 5" />
          <line x1="20" y1="112" x2="300" y2="112" strokeDasharray="3 5" />
        </g>

        {/* Connection paths from developer nodes to center hub */}
        <g fill="none" stroke="#103492" strokeOpacity="0.22" strokeWidth="1.5">
          <path d="M73 38 C112 38, 122 75, 160 75" />
          <path d="M73 112 C112 112, 122 75, 160 75" />
          <path d="M247 38 C208 38, 198 75, 160 75" />
          <path d="M247 112 C208 112, 198 75, 160 75" />
        </g>

        {/* Animated data/mandate flow lines */}
        <g fill="none" stroke="#103492" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 18">
          <path d="M73 38 C112 38, 122 75, 160 75" className="b360-svg-flow" />
          <path d="M73 112 C112 112, 122 75, 160 75" className="b360-svg-flow b360-flow-d1" />
          <path d="M247 38 C208 38, 198 75, 160 75" className="b360-svg-flow b360-flow-d2" />
          <path d="M247 112 C208 112, 198 75, 160 75" className="b360-svg-flow b360-flow-d3" />
        </g>

        {/* Outer Developer Nodes with Real Builder Logos */}
        {[
          { x: 46, y: 38, name: 'Prestige', src: '/assets/builders/prestige.svg' },
          { x: 46, y: 112, name: 'Godrej', src: '/assets/builders/godrej.svg' },
          { x: 274, y: 38, name: 'Brigade', src: '/assets/builders/brigade.svg' },
          { x: 274, y: 112, name: 'Candeur', src: '/assets/builders/candeur.png' },
        ].map((node, i) => (
          <g key={node.name} className={`b360-svg-node b360-node-${i + 1}`}>
            <rect
              x={node.x - 27}
              y={node.y - 15}
              width="54"
              height="30"
              rx="8"
              fill="#FFFFFF"
              stroke="#E4E4E7"
              strokeWidth="1.2"
            />
            <image
              href={node.src}
              x={node.x - 22}
              y={node.y - 11}
              width="44"
              height="22"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        ))}

        {/* Central Bridl360 Hub */}
        <circle cx="160" cy="75" r="36" fill="url(#b360HubGlow)" />
        <circle
          cx="160"
          cy="75"
          r="24"
          fill="none"
          stroke="#103492"
          strokeWidth="1.4"
          className="b360-svg-pulse-ring"
        />
        <circle cx="160" cy="75" r="20" fill="#103492" />
        <image
          href="/assets/logo-white.png"
          x="148"
          y="61"
          width="24"
          height="28"
          preserveAspectRatio="xMidYMid meet"
        />
      </svg>
    );
  }

  if (type === 'volume') {
    return (
      <svg viewBox="0 0 320 150" className="b360-why-svg" aria-hidden="true">
        <defs>
          <linearGradient id="b360AreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#103492" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#103492" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal baselines */}
        <g stroke="#E4E4E7" strokeWidth="1">
          <line x1="28" y1="122" x2="292" y2="122" />
          <line x1="28" y1="90" x2="292" y2="90" strokeDasharray="3 4" />
          <line x1="28" y1="58" x2="292" y2="58" strokeDasharray="3 4" />
        </g>

        {/* Animated architectural bar columns */}
        <g>
          <rect x="44" y="96" width="18" height="26" rx="4" fill="#E4E4E7" className="b360-svg-bar b360-bar-1" />
          <rect x="82" y="84" width="18" height="38" rx="4" fill="#CBD5E1" className="b360-svg-bar b360-bar-2" />
          <rect x="120" y="72" width="18" height="50" rx="4" fill="#93C5FD" className="b360-svg-bar b360-bar-3" />
          <rect x="158" y="60" width="18" height="62" rx="4" fill="#60A5FA" className="b360-svg-bar b360-bar-4" />
          <rect x="196" y="46" width="18" height="76" rx="4" fill="#1E4EC7" className="b360-svg-bar b360-bar-5" />
          <rect x="234" y="30" width="18" height="92" rx="4" fill="#103492" className="b360-svg-bar b360-bar-6" />
        </g>

        {/* Area fill + Trend Curve */}
        <path
          d="M53 92 C100 84, 140 62, 180 50 C215 40, 235 30, 268 22 L268 122 L53 122 Z"
          fill="url(#b360AreaGrad)"
        />
        <path
          d="M53 92 C100 84, 140 62, 180 50 C215 40, 235 30, 268 22"
          fill="none"
          stroke="#09090B"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="b360-svg-curve"
        />

        {/* Glowing peak indicator */}
        <circle cx="268" cy="22" r="9" fill="none" stroke="#103492" strokeWidth="1.5" className="b360-svg-pulse-ring" />
        <circle cx="268" cy="22" r="4.5" fill="#103492" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Floating metric pill */}
        <g className="b360-svg-float">
          <rect x="206" y="12" width="52" height="20" rx="10" fill="#09090B" />
          <text x="232" y="25.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">
            DIRECT
          </text>
        </g>
      </svg>
    );
  }

  // 'verified'
  return (
    <svg viewBox="0 0 320 150" className="b360-why-svg" aria-hidden="true">
      {/* Document card */}
      <g className="b360-svg-doc">
        <rect
          x="64"
          y="20"
          width="148"
          height="110"
          rx="12"
          fill="#FFFFFF"
          stroke="#E4E4E7"
          strokeWidth="1.2"
        />
        {/* Document header bar */}
        <rect x="80" y="34" width="60" height="7" rx="3.5" fill="#09090B" />
        <rect x="80" y="48" width="112" height="5" rx="2.5" fill="#E4E4E7" />

        {/* Animated checklist rows */}
        {[
          { y: 68, w: 86, cls: 'b360-chk-1' },
          { y: 86, w: 96, cls: 'b360-chk-2' },
          { y: 104, w: 74, cls: 'b360-chk-3' },
        ].map((row) => (
          <g key={row.y}>
            <circle cx="85" cy={row.y} r="5.5" fill="#103492" fillOpacity="0.14" />
            <path
              d={`M82.5 ${row.y} L84.5 ${row.y + 2} L88 ${row.y - 2}`}
              fill="none"
              stroke="#103492"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={row.cls}
            />
            <rect x="98" y={row.y - 2.5} width={row.w} height="5" rx="2.5" fill="#CBD5E1" />
          </g>
        ))}

        {/* Sweeping verification scanner line */}
        <line
          x1="68"
          y1="28"
          x2="208"
          y2="28"
          stroke="#103492"
          strokeWidth="2"
          strokeOpacity="0.65"
          className="b360-svg-scanner"
        />
      </g>

      {/* Floating Shield-Check Seal */}
      <g className="b360-svg-seal">
        <circle
          cx="228"
          cy="78"
          r="30"
          fill="none"
          stroke="#103492"
          strokeWidth="1.4"
          className="b360-svg-pulse-ring"
        />
        <path
          d="M228 48 L252 58 V76 C252 92 241 104 228 109 C215 104 204 92 204 76 V58 L228 48 Z"
          fill="#103492"
        />
        <path
          d="M218 78 L225 85 L239 70"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => STATS.map(() => 0));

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
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1600;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCounts(STATS.map((stat) => Math.round(stat.target * eased)));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      className="b360-why-section"
      data-visible={isVisible}
      id="why-bridl360"
      aria-labelledby="why-bridl360-heading"
    >
      <BlueSectionBackdrop variant="skyline" />
      <div className="b360-why-header">
        <div className="b360-heading-row">
          <span className="b360-heading-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
                stroke="#09090B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M8.8 12.2L11 14.4L15.4 9.8"
                stroke="#103492"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="b360-hicon-check"
              />
            </svg>
          </span>
          <h2 id="why-bridl360-heading" className="b360-section-heading">
            Why Choose Bridl360
          </h2>
        </div>
        <p className="b360-section-subtitle">
          Institutional-grade advisory built on direct developer trust and transparent execution.
        </p>
      </div>

      <div className="b360-why-grid">
        {STATS.map((stat, idx) => (
          <article key={stat.id} className="b360-stat-card">
            <div className="b360-why-svg-stage">
              <CardAnimatedSvg type={stat.id} />
            </div>

            <div className="b360-stat-content">
              <VStack gap={2}>
                <div className="b360-stat-value">
                  {stat.prefix ?? ''}
                  {counts[idx].toLocaleString('en-IN')}
                  {stat.suffix ?? ''}
                </div>

                <h3 className="b360-stat-label">{stat.label}</h3>
                <p className="b360-stat-desc">{stat.description}</p>
              </VStack>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
