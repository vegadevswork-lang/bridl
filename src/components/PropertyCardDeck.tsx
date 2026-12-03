import { useCallback, useEffect, useRef, useState } from 'react';

interface DevelopmentCard {
  id: string;
  index: string;
  pill: string;
  category: string;
  title: string;
  subtitle: string;
  specs: string;
  access: string;
  image: string;
  imageAlt: string;
}

const DEVELOPMENTS: DevelopmentCard[] = [
  {
    id: 'apartments',
    index: '01',
    pill: 'Apartments',
    category: 'Residential Apartments',
    title: 'Skyline Residences',
    subtitle: 'High-rise sanctuaries and sky-deck penthouses from Tier-1 developers.',
    specs: '3 & 4 BHK · Private Decks',
    access: 'Direct Developer Pricing',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=960&q=85',
    imageAlt: 'Modern architectural residential apartment tower exterior',
  },
  {
    id: 'villas',
    index: '02',
    pill: 'Villas',
    category: 'Luxury Villas',
    title: 'Courtyard Estates',
    subtitle: 'Low-density gated villa enclaves crafted for privacy and light.',
    specs: '4 & 5 BHK · Landscaped Plots',
    access: 'Priority Inventory Access',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=960&q=85',
    imageAlt: 'Minimalist contemporary luxury villa with courtyard',
  },
  {
    id: 'commercial',
    index: '03',
    pill: 'Commercial',
    category: 'Commercial Spaces',
    title: 'Grade-A Workspaces',
    subtitle: 'Institutional office floors and high-street retail in growth corridors.',
    specs: 'Pre-Leased & Bare-Shell',
    access: 'Yield & Mandate Advisory',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=960&q=85',
    imageAlt: 'Modern glass commercial office building facade',
  },
];

interface SpringState {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function PropertyCardDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const springRef = useRef<SpringState>({ x: 0, y: 0, vx: 0, vy: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const cycleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % DEVELOPMENTS.length);
  }, []);

  const cyclePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + DEVELOPMENTS.length) % DEVELOPMENTS.length);
  }, []);

  // Damped spring animation loop when released
  useEffect(() => {
    if (isDragging) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const stiffness = 0.16;
    const damping = 0.76;

    const step = () => {
      const s = springRef.current;
      const t = targetRef.current;

      const fx = (t.x - s.x) * stiffness;
      const fy = (t.y - s.y) * stiffness;

      s.vx = (s.vx + fx) * damping;
      s.vy = (s.vy + fy) * damping;
      s.x += s.vx;
      s.y += s.vy;

      setDragOffset({ x: s.x, y: s.y });

      if (
        Math.abs(s.x - t.x) > 0.25 ||
        Math.abs(s.y - t.y) > 0.25 ||
        Math.abs(s.vx) > 0.25 ||
        Math.abs(s.vy) > 0.25
      ) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        s.x = t.x;
        s.y = t.y;
        s.vx = 0;
        s.vy = 0;
        setDragOffset({ x: t.x, y: t.y });
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isDragging, activeIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = (e.clientY - dragStartRef.current.y) * 0.35;
    springRef.current.x = dx;
    springRef.current.y = dy;
    setDragOffset({ x: dx, y: dy });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const dx = springRef.current.x;
    setIsDragging(false);
    dragStartRef.current = null;

    if (Math.abs(dx) > 85) {
      if (dx < 0) {
        cycleNext();
      } else {
        cyclePrev();
      }
      // Give a subtle recoil impulse in the opposite direction
      springRef.current.x = dx > 0 ? -24 : 24;
      springRef.current.y = 0;
    }
    targetRef.current = { x: 0, y: 0 };
  };

  return (
    <div className="b360-deck-wrapper" id="developments">
      <div
        className="b360-deck-stage"
        role="region"
        aria-label="Featured property asset classes"
      >
        {DEVELOPMENTS.map((item, idx) => {
          const offset = (idx - activeIndex + DEVELOPMENTS.length) % DEVELOPMENTS.length;
          const isTop = offset === 0;

          const baseTranslateY = offset * 18;
          const baseTranslateX = offset * 14;
          const baseScale = 1 - offset * 0.055;
          const baseRotate = offset * 2.2;
          const baseOpacity = offset === 0 ? 1 : offset === 1 ? 0.92 : 0.76;

          const tx = isTop ? dragOffset.x : baseTranslateX;
          const ty = isTop ? dragOffset.y : baseTranslateY;
          const rot = isTop ? dragOffset.x * 0.045 : baseRotate;
          const scale = isTop ? 1 : baseScale;

          return (
            <article
              key={item.id}
              data-active={isTop}
              onPointerDown={isTop ? handlePointerDown : undefined}
              onPointerMove={isTop ? handlePointerMove : undefined}
              onPointerUp={isTop ? handlePointerUp : undefined}
              onPointerCancel={isTop ? handlePointerUp : undefined}
              onClick={
                !isTop
                  ? () => setActiveIndex(idx)
                  : undefined
              }
              style={{
                zIndex: DEVELOPMENTS.length - offset,
                opacity: baseOpacity,
                cursor: isTop ? (isDragging ? 'grabbing' : 'grab') : 'pointer',
                transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotate(${rot}deg)`,
                transition: isTop && isDragging
                  ? 'none'
                  : 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.45s ease',
              }}
              className="b360-deck-card"
            >
              <div className="b360-card-media">
                <img src={item.image} alt={item.imageAlt} loading="eager" />
                <span className="b360-card-index-pill">
                  {item.index} · {item.pill}
                </span>
              </div>

              <div className="b360-card-body">
                <div>
                  <div className="b360-card-category">{item.category}</div>
                  <h2 className="b360-card-title">{item.title}</h2>
                  <p className="b360-card-subtitle">{item.subtitle}</p>
                </div>

                <div className="b360-card-footer">
                  <span>{item.specs}</span>
                  <span>{item.access}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="b360-deck-controls">
        <div className="b360-deck-pills" role="tablist" aria-label="Asset class">
          {DEVELOPMENTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              data-selected={idx === activeIndex}
              className="b360-deck-pill"
              onClick={() => setActiveIndex(idx)}
            >
              {item.index} {item.pill}
            </button>
          ))}
        </div>

        <div className="b360-deck-arrows">
          <button
            type="button"
            className="b360-icon-btn"
            onClick={cyclePrev}
            aria-label="Previous asset class"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="b360-icon-btn"
            onClick={cycleNext}
            aria-label="Next asset class"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
