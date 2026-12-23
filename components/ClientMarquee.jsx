'use client';

import { useEffect, useRef, useState } from 'react';
import { BlurFadeText } from './BlurFadeIn';

const CLIENTS = [
  { name: 'CHEMEX Hygiene Concepts LLC', src: '/clients/chemex.svg',         w: 220, h: 32,  visualH: 38 },
  { name: 'CHEMEX MyHome',               src: '/clients/chemex-myhome.webp', w: 198, h: 180, visualH: 76 },
  { name: 'Abreco General Trading',      src: '/clients/abreco.webp',        w: 224, h: 180, visualH: 72 },
  { name: 'HORECA Hub',                  src: '/clients/horeca-hub.webp',    w: 223, h: 180, visualH: 74 },
  { name: 'The Mother Restaurant',       src: '/clients/the-mother.webp',    w: 594, h: 180, visualH: 62 },
  { name: 'Mamia Foods',                 src: '/clients/mamia-foods.webp',   w: 309, h: 180, visualH: 64 },
  { name: 'Nahla Gen Trading',           src: '/clients/nahla-trading.webp', w: 720, h: 146, visualH: 46 },
  { name: 'Delta Trading Academy',       src: '/clients/delta.webp',         w: 365, h: 160, visualH: 52 },
  { name: 'BISMI Wholesale',             src: '/clients/bismi.webp',         w: 499, h: 156, visualH: 46 },
  { name: 'Tiger Foods',                 src: '/clients/tiger-foods.webp',   w: 322, h: 180, visualH: 68 },
  { name: 'Telal Gents Fashion',         src: '/clients/telal.svg',          w: 240, h: 38,  visualH: 42 },
  { name: 'Yalla Voyage',                src: '/clients/yalla-voyage.webp',  w: 391, h: 220, visualH: 74 },
];

function LogoItem({ client, decorative = false }) {
  return (
    <div
      className="client-logo-card flex-shrink-0 flex items-center justify-center px-8 md:px-12 h-28 rounded-2xl transition-colors duration-300 hover:bg-white/40 select-none"
      title={client.name}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <img
        src={client.src}
        alt={decorative ? '' : client.name}
        width={client.w}
        height={client.h}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="client-logo-img w-auto object-contain pointer-events-none"
        style={{ height: `${client.visualH}px`, maxWidth: '270px' }}
      />
    </div>
  );
}

export default function ClientMarquee() {
  const bg = '#F0EBE3';
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const primarySetRef = useRef(null);

  const offsetRef = useRef(0);
  const setWidthRef = useRef(0);
  const hoveringRef = useRef(false);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const velocityRef = useRef(0);
  const lastMoveTimeRef = useRef(0);

  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const primary = primarySetRef.current;
    if (!track || !primary) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      setWidthRef.current = primary.getBoundingClientRect().width;
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(primary);

    let rafId = null;
    let prevTime = performance.now();
    const AUTO_SPEED = 45; // px per second

    const wrapOffset = (x, width) => {
      if (width <= 0) return x;
      let next = x % width;
      if (next > 0) next -= width;
      return next;
    };

    const tick = (now) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      const width = setWidthRef.current;
      if (width > 0 && !draggingRef.current) {
        if (Math.abs(velocityRef.current) > 8) {
          offsetRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.06, dt);
        } else {
          velocityRef.current = 0;
          if (!hoveringRef.current && !prefersReduced) {
            offsetRef.current -= AUTO_SPEED * dt;
          }
        }
        offsetRef.current = wrapOffset(offsetRef.current, width);
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    draggingRef.current = true;
    setDragging(true);
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    velocityRef.current = 0;
    viewportRef.current?.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const track = trackRef.current;
    const width = setWidthRef.current;
    if (!track || width <= 0) return;

    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    const dt = Math.max((now - lastMoveTimeRef.current) / 1000, 0.008);

    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = now;
    velocityRef.current = dx / dt;

    let next = offsetRef.current + dx;
    next = next % width;
    if (next > 0) next -= width;
    offsetRef.current = next;
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };

  const endDrag = (e) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    // Clamp release inertia so quick flicks feel natural
    velocityRef.current = Math.max(-900, Math.min(900, velocityRef.current));
    try {
      viewportRef.current?.releasePointerCapture?.(e.pointerId);
    } catch {}
  };

  return (
    <section
      id="clients"
      aria-label="Our trusted clients"
      className="relative py-20 md:py-24 overflow-hidden"
      style={{
        background: bg,
        fontFamily: 'var(--font-bricolage), sans-serif',
      }}
    >
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-10 md:mb-14 text-center">
          <BlurFadeText
            text="OUR TRUSTED CLIENTS"
            as="h2"
            className="text-[12px] md:text-[13px] tracking-[0.22em] uppercase font-semibold text-forest-600/80"
            delay={0}
            charDelay={0.02}
            duration={0.45}
          />
          <p
            className="mt-2.5 text-sm md:text-[0.95rem] text-forest-700/65"
            style={{ fontFamily: 'var(--font-bricolage), sans-serif' }}
          >
            Brands we&apos;ve partnered with across the Middle East and South Asia
          </p>
        </div>

        {/* Draggable infinite marquee; pauses on hover so each logo can be viewed in full colour */}
        <div
          ref={viewportRef}
          onPointerEnter={() => { hoveringRef.current = true; }}
          onPointerLeave={(e) => { hoveringRef.current = false; endDrag(e); }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative overflow-hidden py-4 select-none"
          style={{
            cursor: dragging ? 'grabbing' : 'grab',
            touchAction: 'pan-y',
          }}
        >
          <div
            className="pointer-events-none absolute left-0 top-0 h-full w-16 md:w-36 z-10"
            style={{
              background: `linear-gradient(to right, ${bg} 0%, ${bg}cc 45%, transparent 100%)`,
            }}
          />
          <div
            className="pointer-events-none absolute right-0 top-0 h-full w-16 md:w-36 z-10"
            style={{
              background: `linear-gradient(to left, ${bg} 0%, ${bg}cc 45%, transparent 100%)`,
            }}
          />

          <div
            ref={trackRef}
            className="flex w-max items-center will-change-transform"
          >
            <div ref={primarySetRef} className="flex items-center">
              {CLIENTS.map((client) => (
                <LogoItem key={`primary-${client.name}`} client={client} />
              ))}
            </div>
            <div className="flex items-center" aria-hidden="true">
              {CLIENTS.map((client) => (
                <LogoItem key={`dup-${client.name}`} client={client} decorative />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
