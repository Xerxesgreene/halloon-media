'use client';

import BlurFadeIn from './BlurFadeIn';

const REASONS = [
  {
    num: '01',
    title: 'Strategy First',
    body: 'No fluff, just results. Thoughtful strategy and execution that make your brand stronger every step of the way.',
  },
  {
    num: '02',
    title: 'Local Insight',
    body: 'Deep roots across UAE, KSA, Qatar, Kuwait, Oman and India — we combine local nuance with international best practices.',
  },
  {
    num: '03',
    title: 'Measurable Outcomes',
    body: 'Smart media solutions tied to real business metrics. We track what matters and optimise relentlessly.',
  },
];

const POINTS = [
  '360° coverage — Strategy, digital, production, events and many more',
  'Regional expertise — UAE, KSA, Qatar, Kuwait, Oman, India projects',
  'Dynamic team of 40+ skilled professionals',
  '8+ years of expertise in media & brand consultancy',
  '35+ brands served across multiple industries',
];

export default function WhyChooseUs() {
  return (
    <>
      <style>{`
        .wcu-section {
          background: #F0EBE3;
          font-family: var(--font-dm-sans), sans-serif;
          overflow: hidden;
          width: 100%;
          box-sizing: border-box;
        }

        .wcu-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px;
          padding: 110px 24px 72px;
        }
        .wcu-eyebrow {
          display: inline-block;
          font-family: var(--font-bricolage), sans-serif;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #47876F;
        }
        .wcu-title {
          font-family: var(--font-bricolage), sans-serif;
          font-weight: 800;
          font-size: clamp(2.2rem, 4.5vw, 4.2rem);
          line-height: 1.05;
          letter-spacing: -0.04em;
          color: #1F3F33;
          margin: 0;
        }
        .wcu-title em {
          font-family: var(--font-dm-serif), serif;
          font-style: italic;
          font-weight: 400;
          color: #47876F;
          letter-spacing: -0.03em;
        }
        .wcu-subtitle {
          font-size: 0.92rem;
          color: #5C6B62;
          max-width: 440px;
          line-height: 1.75;
          margin: 0;
          text-align: center;
          font-family: var(--font-bricolage), sans-serif;
        }

        .wcu-split {
          display: grid;
          grid-template-columns: 58% 42%;
          border-top: 1px solid rgba(31,63,51,0.1);
          min-height: 620px;
        }
        .wcu-split > div {
          display: contents;
        }

        .wcu-img-panel {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: hidden;
          border-right: 1px solid rgba(31,63,51,0.1);
          background: radial-gradient(circle at 55% 65%, rgba(94,176,131,0.12) 0%, rgba(240,235,227,0) 65%);
        }
        .wcu-watermark {
          position: absolute;
          left: clamp(6px, 1.5vw, 28px);
          top: 50%;
          transform: translateY(-50%) rotate(-90deg);
          transform-origin: center center;
          font-family: var(--font-bricolage), sans-serif;
          font-weight: 800;
          font-size: clamp(3rem, 5vw, 5.5rem);
          letter-spacing: -0.01em;
          color: rgba(31,63,51,0.12);
          white-space: nowrap;
          pointer-events: none;
          z-index: 1;
          user-select: none;
        }
        .wcu-img-panel img {
          width: 118%;
          max-width: none;
          height: auto;
          display: block;
          position: relative;
          z-index: 2;
          filter: drop-shadow(0 -10px 50px rgba(0,0,0,0.08));
          margin-bottom: -2%;
        }

        .wcu-right-panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(40px, 6vw, 80px) clamp(32px, 5vw, 64px);
        }
        .wcu-right-label {
          font-family: var(--font-bricolage), sans-serif;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #47876F;
          margin-bottom: 24px;
          display: block;
        }
        .wcu-right-para {
          font-family: var(--font-bricolage), sans-serif;
          font-weight: 400;
          font-size: clamp(1.05rem, 1.5vw, 1.28rem);
          color: rgba(31,63,51,0.75);
          line-height: 1.85;
          margin: 0 0 28px;
        }
        .wcu-right-para strong { color: #1F3F33; font-weight: 700; }

        .wcu-points {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .wcu-point {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 16px;
          background: rgba(94,176,131,0.06);
          border: 1px solid rgba(94,176,131,0.16);
          border-radius: 12px;
          transition: background 0.25s, border-color 0.25s, transform 0.25s;
          cursor: default;
        }
        .wcu-point:hover {
          background: rgba(94,176,131,0.12);
          border-color: rgba(94,176,131,0.32);
          transform: translateX(4px);
        }
        .wcu-point-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #5eb083;
          flex-shrink: 0;
          margin-top: 7px;
        }
        .wcu-point-text {
          font-family: var(--font-bricolage), sans-serif;
          font-size: clamp(0.84rem, 1vw, 0.94rem);
          color: rgba(31,63,51,0.8);
          line-height: 1.6;
          font-weight: 400;
        }

        .wcu-reasons {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid rgba(31,63,51,0.1);
          border-bottom: 1px solid rgba(31,63,51,0.1);
        }
        .wcu-reasons > div {
          display: contents;
        }
        .wcu-reason {
          position: relative;
          padding: 44px clamp(20px, 3vw, 44px);
          border-right: 1px solid rgba(31,63,51,0.1);
          transition: background 0.3s;
        }
        .wcu-reason::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: #5eb083;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .wcu-reason:last-child { border-right: none; }
        .wcu-reason:hover { background: rgba(94,176,131,0.05); }
        .wcu-reason:hover::before { transform: scaleX(1); }
        .wcu-reason-num {
          font-family: var(--font-bricolage), sans-serif;
          font-size: 0.65rem; font-weight: 700;
          letter-spacing: 0.2em; color: #47876F;
          margin-bottom: 12px; display: block;
        }
        .wcu-reason-title {
          font-family: var(--font-bricolage), sans-serif;
          font-weight: 800;
          font-size: clamp(1.1rem, 1.6vw, 1.35rem);
          letter-spacing: -0.025em; color: #1F3F33;
          margin: 0 0 10px; line-height: 1.1;
        }
        .wcu-reason-body {
          font-size: 0.88rem;
          color: #5C6B62;
          line-height: 1.8; margin: 0;
        }

        @media (max-width: 768px) {
          .wcu-header {
            padding: 64px 20px 40px;
            gap: 12px;
            align-items: flex-start;
            text-align: left;
          }
          .wcu-title { font-size: clamp(2rem, 9vw, 2.8rem); line-height: 1.08; }
          .wcu-subtitle { max-width: 100%; text-align: left; font-size: 0.9rem; }
          .wcu-split { grid-template-columns: 1fr; min-height: unset; }
          .wcu-split > div { display: block; }
          .wcu-img-panel {
            border-right: none;
            border-bottom: 1px solid rgba(31,63,51,0.1);
            min-height: 280px;
            max-height: 340px;
            justify-content: center;
            align-items: center;
          }
          .wcu-img-panel img {
            width: 88vw;
            max-width: 100%;
            margin-bottom: 0;
            object-fit: contain;
          }
          .wcu-watermark { font-size: 2rem; left: 4px; }
          .wcu-right-panel { padding: 32px 20px 40px; }
          .wcu-right-label { margin-bottom: 14px; }
          .wcu-right-para { font-size: 0.95rem; margin-bottom: 20px; }
          .wcu-points { gap: 8px; }
          .wcu-point { padding: 10px 14px; border-radius: 10px; }
          .wcu-point-text { font-size: 0.85rem; line-height: 1.55; }
          .wcu-reasons { grid-template-columns: 1fr; }
          .wcu-reasons > div { display: block; }
          .wcu-reason {
            border-right: none;
            border-bottom: 1px solid rgba(31,63,51,0.1);
            padding: 28px 20px;
          }
          .wcu-reason:last-child { border-bottom: none; }
        }
      `}</style>

      <section id="why-choose-us" className="wcu-section">
        <BlurFadeIn delay={0.1} duration={0.65}>
          <div className="wcu-header">
            <span className="wcu-eyebrow">Why Choose Us</span>
            <h2 className="wcu-title">
              Built for brands<br />
              that <em>mean it.</em>
            </h2>
            <p className="wcu-subtitle">
              Over 8 years of expertise, 40+ specialists, and measurable results across 6 markets.
            </p>
          </div>
        </BlurFadeIn>

        <div className="wcu-split">
          <BlurFadeIn delay={0.12} duration={0.85}>
            <div className="wcu-img-panel">
              <span className="wcu-watermark" aria-hidden="true">WHY CHOOSE US?</span>
              <img
                src="/images/e1.webp"
                alt="Why choose Halloon Media"
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </div>
          </BlurFadeIn>

          <BlurFadeIn delay={0.2} duration={0.75}>
            <div className="wcu-right-panel">
              <span className="wcu-right-label">Our Difference</span>
              <p className="wcu-right-para">
                We&apos;re not just another agency. We&apos;re a{' '}
                <strong>360° media consultancy</strong> built to make your brand
                visible, credible, and impossible to ignore.
              </p>
              <ul className="wcu-points">
                {POINTS.map((label) => (
                  <li key={label} className="wcu-point">
                    <div className="wcu-point-dot" aria-hidden="true" />
                    <span className="wcu-point-text">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BlurFadeIn>
        </div>

        <div className="wcu-reasons">
          {REASONS.map((r, i) => (
            <BlurFadeIn key={r.num} delay={0.15 + i * 0.08} duration={0.65}>
              <div className="wcu-reason">
                <span className="wcu-reason-num">{r.num}</span>
                <h3 className="wcu-reason-title">{r.title}</h3>
                <p className="wcu-reason-body">{r.body}</p>
              </div>
            </BlurFadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
