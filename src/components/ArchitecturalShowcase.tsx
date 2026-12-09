import { useEffect, useRef, useState } from 'react';

export function ArchitecturalShowcase() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hasStarted, setHasStarted] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth > 1024;
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const tiltRafRef = useRef<number | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });

  // On mobile & tablet (<= 1024px), wait until the user scrolls to the video before revealing & playing
  useEffect(() => {
    if (hasStarted) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    const video = videoRef.current;
    if (video && hasStarted) {
      video.muted = true;
      video.currentTime = 0;
      video.playbackRate = 1;
      video.play().catch(() => {
        // Autoplay fallback handled silently if blocked
      });
    }
  }, [hasStarted]);

  useEffect(() => {
    return () => {
      if (tiltRafRef.current !== null) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const loopLastHalfSecond = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    const loopStart = Math.max(0, video.duration - 0.5);
    video.playbackRate = 0.5;
    video.currentTime = loopStart;
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0.5) return;

    if (video.currentTime >= video.duration - 0.08) {
      loopLastHalfSecond();
    }
  };

  const startTiltLoop = () => {
    if (tiltRafRef.current !== null) return;
    const tick = () => {
      const c = currentTiltRef.current;
      const t = targetTiltRef.current;
      c.x += (t.x - c.x) * 0.1;
      c.y += (t.y - c.y) * 0.1;
      setTilt({ x: c.x, y: c.y });

      if (Math.abs(t.x - c.x) > 0.01 || Math.abs(t.y - c.y) > 0.01) {
        tiltRafRef.current = requestAnimationFrame(tick);
      } else {
        tiltRafRef.current = null;
      }
    };
    tiltRafRef.current = requestAnimationFrame(tick);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetTiltRef.current = { x: nx * 3.5, y: ny * -2.5 };
    startTiltLoop();
  };

  const handleMouseLeave = () => {
    targetTiltRef.current = { x: 0, y: 0 };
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
        className="b360-video-frame"
        data-ready={hasStarted}
        style={{
          transform: `perspective(1200px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
        }}
      >
        <video
          ref={videoRef}
          src="/assets/hero-liked1.mp4"
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          onEnded={loopLastHalfSecond}
          className="b360-hero-video"
          aria-label="Bridl360 architectural CAD-to-development 3D animation"
        />
      </div>
    </div>
  );
}
