'use client';

import { ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const WORDS = [
  { text: 'brands',      color: '#5aa88f' },
  { text: 'journeys',    color: '#5689b8' },
  { text: 'stories',     color: '#b08e3f' },
  { text: 'experiences', color: '#cf6846' },
  { text: 'designs',     color: '#7f7285' },
  { text: 'ideas',       color: '#bf6c52' },
  { text: 'moments',     color: '#599b7c' },
  { text: 'campaigns',   color: '#8865b2' },
];

function handleAnchorClick(e, href) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
  e.preventDefault();
  const target = document.querySelector(href);
  if (!target) return;
  if (window.__smoother) {
    window.__smoother.scrollTo(target, true);
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function Hero({ introDone }) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!introDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setWordIndex((i) => (i + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, [introDone]);

  const current = WORDS[wordIndex];

  return (
    <>
      <style>{`
        #hero {
          position: relative;
          width: 100%;
          height: 100vh;
          min-height: 600px;
          background: #F0EBE3;
          font-family: var(--font-dm-sans), sans-serif;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          --forest: #1c3d28;
          --cream: #F0EBE3;
          --green-light: #2d7a42;
        }

        #hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 15% 50%, rgba(28,61,40,0.04) 0%, transparent 55%),
            radial-gradient(ellipse at 85% 30%, rgba(28,61,40,0.03) 0%, transparent 50%);
          pointer-events: none;
          z-index: 1;
        }

        #hero-content {
          position: relative;
          z-index: 10;
          padding-top: 110px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          pointer-events: none;
          width: 100%;
          flex-shrink: 0;
          gap: 6px;
        }

        .tl-eyebrow {
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(28,61,40,0.7);
          margin-bottom: 14px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 9999px;
          background: rgba(255,255,255,0.45);
          border: 1px solid rgba(28,61,40,0.1);
        }
        .tl-eyebrow::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #47876F;
          flex-shrink: 0;
        }

        .hero-h1 {
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .tl-line1 {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.22em;
          font-family: var(--font-bricolage), sans-serif;
          font-weight: 800;
          font-size: clamp(1.1rem, 2vw, 2rem);
          color: var(--forest);
          line-height: 1.05;
          letter-spacing: -0.03em;
          white-space: nowrap;
        }

        .tl-word-slot {
          display: inline-flex;
          align-items: baseline;
          min-width: 7ch;
          justify-content: flex-start;
        }
        .tl-word { display: inline-block; white-space: nowrap; }

        .tl-line2 {
          font-family: var(--font-caveat), cursive;
          font-weight: 700;
          font-size: clamp(2.2rem, 4.8vw, 4.6rem);
          color: var(--forest);
          letter-spacing: -0.02em;
          line-height: 0.95;
          display: block;
        }

        .tl-sub {
          margin-top: 10px;
          font-size: clamp(0.75rem, 0.85vw, 0.86rem);
          color: rgba(28,61,40,0.58);
          line-height: 1.65;
          max-width: 24rem;
          display: block;
        }
        .tl-sub strong { color: var(--forest); font-weight: 700; }

        #explore-center {
          position: relative;
          z-index: 10;
          margin-top: 18px;
          flex-shrink: 0;
          pointer-events: all;
        }

        .h-btn-p {
          padding: 12px 24px;
          background: var(--forest);
          color: var(--cream);
          font-size: 0.68rem;
          border-radius: 9999px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-dm-sans), sans-serif;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 8px 24px -6px rgba(28,61,40,0.42);
          transition: background 0.25s, transform 0.25s, box-shadow 0.25s;
        }
        .h-btn-p:hover {
          background: var(--green-light);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px -6px rgba(28,61,40,0.48);
        }
        .h-btn-p:focus-visible, .h-btn-icon:focus-visible {
          outline: 2px solid #47876F;
          outline-offset: 3px;
        }

        .h-btn-icon { display: none; }

        #halloon-spacer {
          flex: 1 1 0;
          min-height: 10px;
        }

        /* Solid SVG cutout overlay guarantees zero video edge-bleed in all browsers */
        #halloon-layer {
          position: relative;
          width: 100%;
          height: calc(100vw * 0.255);
          min-height: 180px;
          z-index: 2;
          pointer-events: none;
          flex-shrink: 0;
          overflow: hidden;
          isolation: isolate;
          background: #F0EBE3;
        }

        #halloon-layer video {
          position: absolute;
          top: 6px;
          left: 6px;
          right: 6px;
          bottom: 6px;
          width: calc(100% - 12px);
          height: calc(100% - 12px);
          object-fit: cover;
          object-position: center center;
          display: block;
          opacity: 0.94;
        }

        .halloon-cutout-svg {
          position: absolute;
          inset: -1px;
          width: calc(100% + 2px);
          height: calc(100% + 2px);
          display: block;
          z-index: 2;
          pointer-events: none;
        }

        .halloon-cutout-text {
          font-family: var(--font-bricolage), 'Arial Rounded MT Bold', Impact, sans-serif;
          font-weight: 800;
          font-size: 22.5vw;
          letter-spacing: -0.03em;
        }

        .halloon-bottom-seal {
          position: absolute;
          left: 0;
          right: 0;
          bottom: -2px;
          height: 8px;
          background: #F0EBE3;
          z-index: 3;
          pointer-events: none;
        }

        .corner-mark {
          position: absolute; width: 14px; height: 14px;
          opacity: 0.12; pointer-events: none; z-index: 5;
        }
        .corner-mark::before, .corner-mark::after {
          content: ''; position: absolute; background: var(--forest);
        }
        .corner-mark::before { width: 1px; height: 100%; left: 50%; top: 0; }
        .corner-mark::after  { width: 100%; height: 1px; top: 50%; left: 0; }
        .cm-tl { top: 100px; left: 60px; }
        .cm-tr { top: 100px; right: 60px; }
        .cm-bl { bottom: 36px; left: 60px; }
        .cm-br { bottom: 36px; right: 60px; }

        @media (max-width: 768px) {
          #hero {
            height: auto !important;
            min-height: unset !important;
            overflow-x: clip;
            overflow-y: visible;
            align-items: center;
            justify-content: flex-start;
          }
          .corner-mark { display: none; }
          .tl-eyebrow  { display: none; }
          #hero-content {
            padding: 90px 20px 0 20px;
            align-items: center;
            text-align: center;
            pointer-events: all;
            gap: 4px;
          }
          .tl-line1 {
            font-size: clamp(1rem, 5vw, 1.5rem);
            white-space: normal;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.15em;
            line-height: 1.1;
          }
          .tl-word-slot { min-width: 8ch; justify-content: center; }
          .tl-line2 {
            font-size: clamp(2.1rem, 9.5vw, 3.6rem);
            white-space: nowrap;
            line-height: 0.92;
          }
          .tl-sub {
            font-size: 0.78rem;
            max-width: 24rem;
            margin-top: 6px;
          }
          .h-btn-p, #explore-center { display: none; }
          .h-btn-icon {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            font-family: var(--font-dm-sans), sans-serif;
            font-size: 0.68rem;
            font-weight: 700;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: var(--forest);
            text-decoration: none;
            margin-top: 14px;
            margin-bottom: 28px;
            opacity: 0.9;
            pointer-events: all;
          }
          .icon-circle {
            width: 28px;
            height: 28px;
            border-radius: 50%;
            border: 1px solid rgba(28,61,40,0.28);
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          #halloon-spacer { display: none; }
          #halloon-layer {
            margin-top: 8px;
            width: 100vw;
            height: calc(100vw * 0.34);
            max-height: none;
          }
          .halloon-cutout-text {
            font-size: 24.5vw;
          }
          #halloon-and-cta {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 100%;
          }
        }
      `}</style>

      <section id="hero" aria-label="Introduction">
        {['cm-tl', 'cm-tr', 'cm-bl', 'cm-br'].map((c) => (
          <div key={c} className={`corner-mark ${c}`} aria-hidden="true" />
        ))}

        <motion.div
          id="hero-content"
          initial={{ opacity: 1, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="tl-eyebrow">Media &amp; Advertising Consultancy</span>

          <h1 className="hero-h1">
            <span className="tl-line1">
              Let&apos;s create{' '}
              <span className="tl-word-slot">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={current.text}
                    className="tl-word"
                    style={{ color: current.color }}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {current.text}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <span className="tl-line2">together.</span>
          </h1>

          <p className="tl-sub">
            We help businesses find their voice, shape their identity,
            and connect with their audience. <strong>Less talk. More craft.</strong>
          </p>
        </motion.div>

        <div id="explore-center">
          <a
            href="#services"
            className="h-btn-p"
            onClick={(e) => handleAnchorClick(e, '#services')}
          >
            Explore Services <ArrowRight size={11} aria-hidden="true" />
          </a>
        </div>

        <div id="halloon-spacer" aria-hidden="true" />

        <div id="halloon-and-cta" style={{ width: '100%' }}>
          <div id="halloon-layer" aria-hidden="true">
            <video
              src="/videos/video1.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />
            <svg
              className="halloon-cutout-svg"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <defs>
                <mask id="halloon-video-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                  <rect x="0" y="0" width="100%" height="100%" fill="white" />
                  <text
                    x="50%"
                    y="52%"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="black"
                    className="halloon-cutout-text"
                  >
                    Halloon
                  </text>
                </mask>
              </defs>
              <rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                fill="#F0EBE3"
                mask="url(#halloon-video-mask)"
              />
            </svg>
            <div className="halloon-bottom-seal" />
          </div>

          <a
            href="#services"
            className="h-btn-icon"
            onClick={(e) => handleAnchorClick(e, '#services')}
          >
            Explore Services
            <span className="icon-circle" aria-hidden="true">
              <ArrowRight size={12} />
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
