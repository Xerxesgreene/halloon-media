'use client';

import {
  Instagram,
  Youtube,
  MessageCircle,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import Image from 'next/image';

function handleAnchorClick(e, href) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
  e.preventDefault();
  if (window.__smoother) {
    window.__smoother.scrollTo(href, true);
  } else {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative text-white px-6 pt-20 pb-8 overflow-hidden border-t border-white/[0.08]"
      style={{
        background: 'linear-gradient(180deg, #0d1f1a 0%, #1a3a2e 50%, #0d1f1a 100%)',
        fontFamily: 'var(--font-bricolage), sans-serif',
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* TOP SECTION */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">

          {/* BRAND & TAGLINE */}
          <div className="flex flex-col items-start max-w-sm space-y-6">
            <div className="relative w-[260px] h-20 md:w-[340px] md:h-24">
              <Image
                src="/h2.webp"
                alt="Halloon Media"
                fill
                loading="lazy"
                className="object-contain object-left"
              />
            </div>
            <p
              style={{
                fontFamily: 'var(--font-bricolage), sans-serif',
                fontWeight: 400,
                fontSize: '0.9rem',
                color: 'rgba(255,255,255,0.62)',
                lineHeight: 1.8,
              }}
            >
              From the house of <strong style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>Halloon</strong>, crafting strategic, creative,
              and digital solutions across the Middle East and South Asia.
            </p>
          </div>

          {/* NAV LINKS GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-16 lg:gap-24 w-full lg:w-auto">

            {/* MENU */}
            <div className="space-y-5">
              <h3
                style={{
                  fontFamily: 'var(--font-bricolage), sans-serif',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: '#fff',
                }}
              >
                Menu
              </h3>
              <ul className="space-y-3" style={{ fontSize: '0.9rem', fontWeight: 400 }}>
                <li>
                  <a
                    href="#about-section"
                    onClick={(e) => handleAnchorClick(e, '#about-section')}
                    className="hover:text-white transition-colors"
                    style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchorClick(e, '#services')}
                    className="hover:text-white transition-colors"
                    style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#clients"
                    onClick={(e) => handleAnchorClick(e, '#clients')}
                    className="hover:text-white transition-colors"
                    style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}
                  >
                    Clients
                  </a>
                </li>
              </ul>
            </div>

            {/* REGIONS */}
            <div className="space-y-5">
              <h3
                style={{
                  fontFamily: 'var(--font-bricolage), sans-serif',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: '#fff',
                }}
              >
                Regions
              </h3>
              <ul
                className="space-y-3"
                style={{ fontSize: '0.9rem', fontWeight: 400, color: 'rgba(255,255,255,0.6)' }}
              >
                <li>UAE</li>
                <li>KSA</li>
                <li>Qatar</li>
                <li>Kuwait</li>
                <li>Oman</li>
                <li>India</li>
              </ul>
            </div>

            {/* CONTACT */}
            <div className="space-y-5 col-span-2 md:col-span-1">
              <h3
                style={{
                  fontFamily: 'var(--font-bricolage), sans-serif',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: '#fff',
                }}
              >
                Contact
              </h3>

              <ul className="space-y-3" style={{ fontSize: '0.9rem', fontWeight: 400 }}>
                <li>
                  <a
                    href="mailto:hello@halloonmedia.com"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                    style={{ color: 'rgba(255,255,255,0.68)', textDecoration: 'none' }}
                  >
                    <Mail className="w-4 h-4 text-[#78c69a] flex-shrink-0" aria-hidden="true" />
                    <span>hello@halloonmedia.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+971568056934"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                    style={{ color: 'rgba(255,255,255,0.68)', textDecoration: 'none' }}
                  >
                    <Phone className="w-4 h-4 text-[#78c69a] flex-shrink-0" aria-hidden="true" />
                    <span>+971 56 805 6934</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://maps.google.com/?q=Dubai,+United+Arab+Emirates"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                    style={{ color: 'rgba(255,255,255,0.68)', textDecoration: 'none' }}
                  >
                    <MapPin className="w-4 h-4 text-[#78c69a] flex-shrink-0" aria-hidden="true" />
                    <span>Dubai, UAE</span>
                  </a>
                </li>
              </ul>

              <div className="flex gap-3 pt-3" style={{ color: '#78c69a' }}>
                <a
                  href="https://www.youtube.com/@HalloonMediaConsultancy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] inline-flex items-center justify-center hover:border-[#78c69a]/60 hover:bg-[#78c69a]/15 hover:text-white transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/971568056934"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] inline-flex items-center justify-center hover:border-[#78c69a]/60 hover:bg-[#78c69a]/15 hover:text-white transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" fill="currentColor" />
                </a>
                <a
                  href="https://www.instagram.com/halloonmedia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] inline-flex items-center justify-center hover:border-[#78c69a]/60 hover:bg-[#78c69a]/15 hover:text-white transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com/company/halloon-media"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] inline-flex items-center justify-center hover:border-[#78c69a]/60 hover:bg-[#78c69a]/15 hover:text-white transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full h-[1px] bg-white/10 mb-12" />

        {/* BOTTOM */}
        <div className="relative pt-4 pb-4">
          <div className="relative mb-6 flex justify-center" aria-hidden="true">
            <div
              className="text-[18vw] md:text-[14vw] leading-none select-none tracking-tighter text-center"
              style={{
                fontFamily: 'var(--font-dm-serif), serif',
                fontWeight: 400,
                WebkitTextStroke: '1px rgba(255, 255, 255, 0.06)',
                color: 'transparent',
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 65%, transparent 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
              }}
            >
              Halloon
            </div>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-bricolage), sans-serif',
              fontWeight: 500,
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              color: 'rgba(255,255,255,0.45)',
              textAlign: 'center',
            }}
          >
            &copy; {year} Halloon Media Consultancy. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
