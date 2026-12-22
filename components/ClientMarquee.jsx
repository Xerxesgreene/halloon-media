'use client';

import { BlurFadeText } from './BlurFadeIn';

const CLIENTS = [
  { name: 'CHEMEX Hygiene Concepts LLC', src: '/clients/chemex.svg',        w: 220, h: 32, visualH: 30 },
  { name: 'CHEMEX MyHome',               src: '/clients/chemex-myhome.webp', w: 198, h: 180, visualH: 58 },
  { name: 'Abreco General Trading',      src: '/clients/abreco.webp',       w: 224, h: 180, visualH: 56 },
  { name: 'HORECA Hub',                  src: '/clients/horeca-hub.webp',   w: 223, h: 180, visualH: 58 },
  { name: 'The Mother Restaurant',       src: '/clients/the-mother.webp',   w: 594, h: 180, visualH: 48 },
  { name: 'Mamia Foods',                 src: '/clients/mamia-foods.webp',  w: 309, h: 180, visualH: 48 },
  { name: 'Nahla Gen Trading',           src: '/clients/nahla-trading.webp',w: 720, h: 146, visualH: 36 },
  { name: 'Delta Trading Academy',       src: '/clients/delta.webp',        w: 365, h: 160, visualH: 40 },
  { name: 'BISMI Wholesale',             src: '/clients/bismi.webp',        w: 499, h: 156, visualH: 36 },
  { name: 'Tiger Foods',                 src: '/clients/tiger-foods.webp',  w: 322, h: 180, visualH: 52 },
  { name: 'Telal Gents Fashion',         src: '/clients/telal.svg',         w: 240, h: 38, visualH: 34 },
];

function LogoItem({ client, decorative = false }) {
  return (
    <div
      className="client-logo-card flex-shrink-0 flex items-center justify-center px-7 md:px-10 h-20 rounded-2xl transition-colors duration-300 hover:bg-white/40 select-none"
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
        className="client-logo-img w-auto object-contain"
        style={{ height: `${client.visualH}px`, maxWidth: '210px' }}
      />
    </div>
  );
}

export default function ClientMarquee() {
  const bg = '#F0EBE3';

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

        {/* Marquee with edge fades; pauses on hover so each logo can be viewed in full colour */}
        <div className="client-marquee-viewport relative overflow-hidden py-4">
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

          <div className="client-marquee-track">
            {CLIENTS.map((client) => (
              <LogoItem key={`primary-${client.name}`} client={client} />
            ))}
            {CLIENTS.map((client) => (
              <LogoItem key={`dup-${client.name}`} client={client} decorative />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
