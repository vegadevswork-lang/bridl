import { useEffect, useRef, useState } from 'react';

interface AssetHotspot {
  id: 'villas' | 'apartments' | 'commercial';
  label: string;
  subtitle: string;
  dotX: string;
  dotY: string;
  zoneStyle: React.CSSProperties;
  cardAlign: 'left' | 'center' | 'right';
}

const ASSET_HOTSPOTS: AssetHotspot[] = [
  {
    id: 'villas',
    label: 'Luxury Villas',
    subtitle: 'Courtyard Estates · Private Plots',
    dotX: '24%',
    dotY: '62%',
    zoneStyle: { left: '3%', top: '44%', width: '44%', height: '42%' },
    cardAlign: 'left',
  },
  {
    id: 'apartments',
    label: 'Residential Apartments',
    subtitle: 'Skyline Towers · 3 & 4 BHK',
    dotX: '44%',
    dotY: '28%',
    zoneStyle: { left: '32%', top: '6%', width: '30%', height: '44%' },
    cardAlign: 'center',
  },
  {
    id: 'commercial',
    label: 'Commercial Spaces',
    subtitle: 'Grade-A Offices · Prime Corridors',
    dotX: '81%',
    dotY: '30%',
    zoneStyle: { left: '69%', top: '4%', width: '25%', height: '56%' },
    cardAlign: 'right',
  },
];

export function ArchitecturalShowcase() {
  const [hoveredId, setHoveredId] = useState<AssetHotspot['id'] | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startTiltLoop = () => {
    if (rafRef.current !== null) return;
    const tick = () => {
      const c = currentTiltRef.current;
      const t = targetTiltRef.current;
      c.x += (t.x - c.x) * 0.1;
      c.y += (t.y - c.y) * 0.1;
      setTilt({ x: c.x, y: c.y });

      if (Math.abs(t.x - c.x) > 0.01 || Math.abs(t.y - c.y) > 0.01) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltRef.current = { x: nx * 4, y: ny * -3 };
    startTiltLoop();
  };

  const handleMouseLeave = () => {
    targetTiltRef.current = { x: 0, y: 0 };
    setHoveredId(null);
    startTiltLoop();
  };

  return (
    <div
      ref={containerRef}
      className="b360-showcase-wrapper"
      id="developments"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="b360-reveal-stage"
        data-has-hover={hoveredId !== null}
        style={{
          transform: `perspective(1200px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
        }}
      >
        {/* Base Layer: 1:1 Architectural Blueprint Sketch */}
        <img
          src="/assets/development-blueprint.jpg"
          alt="Architectural blueprint of residential apartments, courtyard villa, and commercial tower"
          className="b360-reveal-img b360-bp-base"
          loading="eager"
        />

        {/* Top Layer: Smoothly sweeps from bottom-to-top & crossfades into finished photorealistic scene */}
        <div className="b360-photo-reveal-layer">
          <img
            src="/assets/development-render.jpg"
            alt="Completed luxury residential apartments, courtyard villa, and commercial tower"
            className="b360-reveal-img b360-render-img"
            loading="eager"
          />
        </div>

        {/* Subtle ambient focus overlay when hovering a building */}
        <div className="b360-hover-dim" aria-hidden="true" />

        {/* Interactive Hover Zones & Hotspots */}
        <div className="b360-hotspots-layer">
          {ASSET_HOTSPOTS.map((spot) => (
            <div
              key={spot.id}
              className="b360-hotspot-zone"
              style={spot.zoneStyle}
              onMouseEnter={() => setHoveredId(spot.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(spot.id)}
              onBlur={() => setHoveredId(null)}
              tabIndex={0}
              role="button"
              aria-label={`${spot.label}: ${spot.subtitle}`}
            />
          ))}

          {ASSET_HOTSPOTS.map((spot) => {
            const isHovered = hoveredId === spot.id;
            return (
              <div
                key={`${spot.id}-marker`}
                className="b360-hotspot-anchor"
                data-hovered={isHovered}
                style={{ left: spot.dotX, top: spot.dotY }}
              >
                <span className="b360-hotspot-pulse" aria-hidden="true" />
                <span className="b360-hotspot-dot" aria-hidden="true" />

                <div
                  className="b360-hotspot-card"
                  data-align={spot.cardAlign}
                  data-visible={isHovered}
                >
                  <div className="b360-hotspot-title">{spot.label}</div>
                  <div className="b360-hotspot-sub">{spot.subtitle}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
