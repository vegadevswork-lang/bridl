import { useEffect, useRef, useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { BlueSectionBackdrop } from './BlueSectionBackdrop';

interface StatItem {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description: string;
  icon: 'partners' | 'volume' | 'verified';
}

const STATS: StatItem[] = [
  {
    id: 'partners',
    target: 40,
    suffix: '+',
    label: 'Tier-1 Developer Partners',
    description:
      'Direct channel mandates with India’s premier builders for priority unit selection.',
    icon: 'partners',
  },
  {
    id: 'volume',
    target: 1200,
    prefix: '₹',
    suffix: '+ Cr',
    label: 'Asset Value Advised',
    description:
      'Across luxury apartments, gated villa enclaves, and Grade-A commercial spaces.',
    icon: 'volume',
  },
  {
    id: 'verified',
    target: 100,
    suffix: '%',
    label: 'RERA-Verified & Zero Fee',
    description:
      'Transparent documentation and direct developer pricing with zero buyer brokerage.',
    icon: 'verified',
  },
];

function StatIcon({ type }: { type: StatItem['icon'] }) {
  if (type === 'partners') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 21H21M5 21V7L12 3L19 7V21"
          stroke="#09090B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12H15M9 16H15"
          stroke="#103492"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === 'volume') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 19L9.5 13.5L13.5 17.5L20 10"
          stroke="#103492"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 10H20V15"
          stroke="#09090B"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3L19 6V12C19 16.5 15.8 19.9 12 21C8.2 19.9 5 16.5 5 12V6L12 3Z"
        stroke="#09090B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.2L11.2 14.4L15.5 10"
        stroke="#103492"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
      // Ease-out cubic for smooth deceleration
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
            <VStack gap={3}>
              <div className="b360-stat-top">
                <span className="b360-stat-icon-wrap">
                  <StatIcon type={stat.icon} />
                </span>
                <span className="b360-stat-bar" aria-hidden="true" />
              </div>

              <div className="b360-stat-value">
                {stat.prefix ?? ''}
                {counts[idx].toLocaleString('en-IN')}
                {stat.suffix ?? ''}
              </div>

              <h3 className="b360-stat-label">{stat.label}</h3>
              <p className="b360-stat-desc">{stat.description}</p>
            </VStack>
          </article>
        ))}
      </div>
    </section>
  );
}
