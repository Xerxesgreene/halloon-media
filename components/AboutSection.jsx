'use client';

import { useRef, useState, useEffect } from 'react';
import BlurFadeIn from './BlurFadeIn';

const STATS = [
  { value: 8,  suffix: '+', label: 'Years of expertise' },
  { value: 40, suffix: '+', label: 'In-house experts' },
  { value: 6,  suffix: '',  label: 'Regional markets' },
  { value: 35, suffix: '+', label: 'Brands served' },
];

// Renders the final number in initial SSR/HTML for SEO, link previews & no-JS visitors,
// then smoothly counts up from 0 on scroll when JS runs.
function Counter({ value, suffix }) {
  const [count, setCount] = useState(value);
  const ref = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          observer.disconnect();
          const duration = 1400;
          const start = performance.now();
          setCount(0);
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - p, 4);
            setCount(Math.round(ease * value));
            if (p < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setCount(value);
            }
          };
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      {count}{suffix}
    </span>
  );
}

export default function AboutSection() {
  return (
    <>
      <style>{`
        #about-section {
          background: #F0EBE3;
          font-family: var(--font-bricolage), sans-serif;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }

        .ab-header {
          max-width: 1200px;
          margin: 0 auto;
          padding: 120px 72px 80px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-sizing: border-box;
        }
        .ab-eyebrow {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #47876F;
          margin-bottom: 20px;
          display: block;
        }
        .ab-headline {
          font-family: var(--font-bricolage), sans-serif;
          font-weight: 800;
          font-size: clamp(2.4rem, 4.5vw, 4.2rem);
          line-height: 1.03;
          letter-spacing: -0.04em;
          color: #1F3F33;
          margin: 0 0 20px;
        }
        .ab-headline em {
          font-family: var(--font-dm-serif), serif;
          font-style: italic;
          font-weight: 400;
          color: #47876F;
          letter-spacing: -0.03em;
        }
        .ab-subheading {
          font-size: 0.94rem;
          color: #5C6B62;
          max-width: 480px;
          line-height: 1.8;
          margin: 0;
          font-weight: 400;
          text-align: center;
        }

        .ab-divider {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 72px;
          box-sizing: border-box;
        }
        .ab-divider hr {
          border: none;
          border-top: 1px solid rgba(31,63,51,0.1);
          margin: 0;
        }

        .ab-stats {
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 72px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          box-sizing: border-box;
        }
        .ab-stat {
          padding: 0 40px;
          border-right: 1px solid rgba(31,63,51,0.1);
          text-align: center;
        }
        .ab-stat:first-child { padding-left: 0; }
        .ab-stat:last-child  { border-right: none; padding-right: 0; }
        .ab-stat-num {
          font-family: var(--font-bricolage), sans-serif;
          font-weight: 800;
          font-size: clamp(2.8rem, 4.5vw, 4.2rem);
          letter-spacing: -0.05em;
          color: #1F3F33;
          line-height: 1;
          margin-bottom: 10px;
          display: block;
          font-variant-numeric: tabular-nums;
        }
        .ab-stat-label {
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #6B7F73;
        }

        .ab-body-row {
          max-width: 1200px;
          margin: 0 auto;
          padding: 72px 72px 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: start;
          box-sizing: border-box;
        }
        .ab-body-left p {
          font-size: 1rem;
          line-height: 1.9;
          color: #5C6B62;
          margin: 0 0 20px;
          font-weight: 400;
        }
        .ab-body-left p:last-child { margin-bottom: 0; }
        .ab-body-left strong { color: #1F3F33; font-weight: 700; }

        .ab-markets-label {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #6B7F73;
          margin-bottom: 20px;
          display: block;
        }
        .ab-markets-list {
          list-style: none;
          margin: 0 0 40px;
          padding: 0;
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .ab-market-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: rgba(255,255,255,0.4);
          border: 1px solid rgba(31,63,51,0.14);
          border-radius: 100px;
          cursor: default;
          transition: background 0.25s, border-color 0.25s, transform 0.25s, box-shadow 0.25s;
          white-space: nowrap;
        }
        .ab-market-item::before {
          content: '';
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #5eb083;
          flex-shrink: 0;
        }
        .ab-market-item:hover {
          background: #1F3F33;
          border-color: #1F3F33;
          transform: translateY(-2px);
          box-shadow: 0 8px 18px -8px rgba(31,63,51,0.4);
        }
        .ab-market-item:hover .ab-market-name { color: #F0EBE3; }
        .ab-market-name {
          font-weight: 600;
          font-size: 0.82rem;
          color: #1F3F33;
          letter-spacing: 0.01em;
          transition: color 0.25s;
        }

        .ab-pull-quote {
          font-family: var(--font-dm-serif), serif;
          font-style: italic;
          font-size: clamp(1.4rem, 2.2vw, 2rem);
          font-weight: 400;
          line-height: 1.45;
          letter-spacing: -0.01em;
          color: #1F3F33;
          margin: 0 0 36px;
          padding-left: 24px;
          border-left: 3px solid #5eb083;
        }

        @media (max-width: 1024px) {
          .ab-header   { padding: 100px 48px 72px; }
          .ab-divider  { padding: 0 48px; }
          .ab-stats    { padding: 64px 48px; }
          .ab-body-row { padding: 64px 48px 80px; gap: 64px; }
        }

        @media (max-width: 768px) {
          .ab-header { padding: 72px 20px 48px; }
          .ab-subheading { max-width: 100%; font-size: 0.9rem; }
          .ab-divider { padding: 0 20px; }
          .ab-stats {
            grid-template-columns: 1fr 1fr;
            padding: 40px 20px;
          }
          .ab-stat {
            padding: 24px 16px;
            border-right: none !important;
            border-bottom: 1px solid rgba(31,63,51,0.1);
            text-align: left;
          }
          .ab-stat:nth-last-child(-n+2) { border-bottom: none !important; }
          .ab-stat-num { font-size: clamp(2rem, 9vw, 2.8rem); }
          .ab-stat-label { font-size: 0.62rem; letter-spacing: 0.12em; }
          .ab-body-row {
            grid-template-columns: 1fr;
            padding: 40px 20px 72px;
            gap: 40px;
          }
          .ab-body-left p { font-size: 0.94rem; }
          .ab-pull-quote {
            font-size: clamp(1.15rem, 4.5vw, 1.4rem);
            padding-left: 16px;
            margin-bottom: 28px;
          }
        }
      `}</style>

      <section id="about-section">
        <div className="ab-header">
          <BlurFadeIn delay={0.1} yOffset={16}>
            <span className="ab-eyebrow">About Us</span>
          </BlurFadeIn>
          <BlurFadeIn delay={0.18} yOffset={24}>
            <h2 className="ab-headline">
              Pioneering Media <em>Excellence</em>
            </h2>
          </BlurFadeIn>
          <BlurFadeIn delay={0.25} yOffset={16}>
            <p className="ab-subheading">
              A 360° media consultancy bridging the Middle East and South Asia — local expertise, global standards.
            </p>
          </BlurFadeIn>
        </div>

        <div className="ab-divider"><hr /></div>

        <div className="ab-stats">
          {STATS.map((s, i) => (
            <BlurFadeIn key={s.label} delay={0.08 + i * 0.06} yOffset={14}>
              <div className="ab-stat">
                <span className="ab-stat-num">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="ab-stat-label">{s.label}</span>
              </div>
            </BlurFadeIn>
          ))}
        </div>

        <div className="ab-divider"><hr /></div>

        <div className="ab-body-row">
          <BlurFadeIn delay={0.12} yOffset={20}>
            <div className="ab-body-left">
              <p>
                <strong>Halloon Media</strong> is a leading media consultancy with a strong presence across the Middle East and South Asia, bringing local expertise with global standards to every project we take on.
              </p>
              <p>
                We specialise in transforming brands through innovative media strategies, creative campaigns, and digital excellence across UAE, KSA, Qatar, Kuwait, Oman and India.
              </p>
            </div>
          </BlurFadeIn>

          <BlurFadeIn delay={0.2} yOffset={20}>
            <div>
              <blockquote className="ab-pull-quote">
                &ldquo;We transform how brands are perceived, felt, and remembered.&rdquo;
              </blockquote>
              <span className="ab-markets-label">Where We Operate</span>
              <ul className="ab-markets-list">
                {['UAE', 'KSA', 'Qatar', 'Kuwait', 'Oman', 'India'].map((name) => (
                  <li key={name} className="ab-market-item">
                    <span className="ab-market-name">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFadeIn>
        </div>
      </section>
    </>
  );
}
