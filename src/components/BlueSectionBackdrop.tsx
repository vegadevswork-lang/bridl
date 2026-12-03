import { useEffect, useRef, useState } from 'react';

interface BlueSectionBackdropProps {
  variant: 'floorplan' | 'skyline' | 'compass360';
}

export function BlueSectionBackdrop({ variant }: BlueSectionBackdropProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const el = backdropRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      // Skip calculation if well outside viewport
      if (rect.bottom < -100 || rect.top > viewportH + 100) return;

      const centerDelta = rect.top + rect.height / 2 - viewportH / 2;
      const normalized = Math.max(-1, Math.min(1, centerDelta / viewportH));
      setOffsetY(normalized * 32);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={backdropRef} className="b360-blue-backdrop" aria-hidden="true">
      <div
        className="b360-blue-glow"
        style={{ transform: `translate3d(0, ${-offsetY * 0.35}px, 0)` }}
      />

      {variant === 'floorplan' && (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMaxYMin meet"
          className="b360-blue-corner-svg"
          style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
        >
          <g stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Architectural CAD grid */}
            <path
              d="M120 40 H620 M160 110 H620 M200 180 H620 M240 250 H620"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <path
              d="M320 10 V310 M440 10 V310 M560 10 V310"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            {/* Axonometric luxury villa + courtyard floorplan */}
            <polygon
              points="280,150 450,70 595,140 425,220"
              strokeOpacity="0.3"
              strokeWidth="1.6"
              fill="#FFFFFF"
              fillOpacity="0.04"
            />
            <polygon
              points="315,148 445,86 555,138 425,200"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            {/* Upper cantilevered roof slab */}
            <polygon
              points="335,105 455,48 565,100 445,157"
              strokeOpacity="0.34"
              strokeWidth="1.6"
              fill="#FFFFFF"
              fillOpacity="0.06"
            />
            <line x1="335" y1="105" x2="335" y2="142" strokeOpacity="0.24" strokeWidth="1.3" />
            <line x1="445" y1="157" x2="445" y2="195" strokeOpacity="0.24" strokeWidth="1.3" />
            <line x1="565" y1="100" x2="565" y2="136" strokeOpacity="0.24" strokeWidth="1.3" />
            {/* Dimension ticks */}
            <path d="M265 135 L435 55" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="265" cy="135" r="2.5" fill="#93C5FD" fillOpacity="0.6" stroke="none" />
            <circle cx="435" cy="55" r="2.5" fill="#93C5FD" fillOpacity="0.6" stroke="none" />
          </g>
        </svg>
      )}

      {variant === 'skyline' && (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMaxYMin meet"
          className="b360-blue-corner-svg"
          style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
        >
          <g stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* High-rise residential & commercial skyline */}
            <rect x="270" y="130" width="76" height="190" strokeOpacity="0.22" strokeWidth="1.4" fill="#FFFFFF" fillOpacity="0.03" />
            <rect x="366" y="68" width="96" height="252" strokeOpacity="0.3" strokeWidth="1.6" fill="#FFFFFF" fillOpacity="0.05" />
            <rect x="482" y="102" width="84" height="218" strokeOpacity="0.25" strokeWidth="1.5" fill="#FFFFFF" fillOpacity="0.04" />
            {/* Tower crown & spire */}
            <path d="M386 68 V46 H442 V68 M414 46 V22" strokeOpacity="0.32" strokeWidth="1.5" />
            {/* Floor mullions */}
            <path
              d="M366 105 H462 M366 140 H462 M366 175 H462 M366 210 H462 M366 245 H462"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <line x1="398" y1="68" x2="398" y2="320" strokeOpacity="0.16" strokeWidth="1" />
            <line x1="430" y1="68" x2="430" y2="320" strokeOpacity="0.16" strokeWidth="1" />
            <path
              d="M482 138 H566 M482 174 H566 M482 210 H566 M482 246 H566"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <path
              d="M270 165 H346 M270 200 H346 M270 235 H346"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            {/* Ground datum */}
            <line x1="210" y1="320" x2="600" y2="320" strokeOpacity="0.28" strokeWidth="1.4" />
          </g>
        </svg>
      )}

      {variant === 'compass360' && (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMaxYMin meet"
          className="b360-blue-corner-svg"
          style={{ transform: `translate3d(0, ${offsetY}px, 0)` }}
        >
          <g stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* 360° Masterplan Survey Dial + Architectural Silhouette */}
            <circle cx="460" cy="155" r="130" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="6 6" />
            <circle cx="460" cy="155" r="98" strokeOpacity="0.24" strokeWidth="1.4" />
            <circle cx="460" cy="155" r="64" strokeOpacity="0.18" strokeWidth="1.1" strokeDasharray="3 5" />
            <line x1="305" y1="155" x2="615" y2="155" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="460" y1="10" x2="460" y2="300" strokeOpacity="0.14" strokeWidth="1" />
            {/* Minimalist architectural building inside the 360° ring */}
            <polygon
              points="420,195 460,108 500,195"
              strokeOpacity="0.3"
              strokeWidth="1.5"
              fill="#FFFFFF"
              fillOpacity="0.05"
            />
            <rect
              x="434"
              y="142"
              width="52"
              height="68"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              fill="#FFFFFF"
              fillOpacity="0.04"
            />
            <line x1="460" y1="142" x2="460" y2="210" strokeOpacity="0.2" strokeWidth="1" />
            <circle cx="460" cy="25" r="3" fill="#93C5FD" fillOpacity="0.7" stroke="none" />
            <circle cx="590" cy="155" r="3" fill="#93C5FD" fillOpacity="0.7" stroke="none" />
          </g>
        </svg>
      )}
    </div>
  );
}
