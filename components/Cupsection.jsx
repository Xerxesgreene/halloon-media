'use client';

import {
  motion,
  useSpring,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const styles = `
  .cup-hero-wrapper {
    background: #F0EBE3;
    padding: 28px 28px 28px 28px;
    font-family: var(--font-bricolage), sans-serif;
  }

  .cup-hero {
    width: 100%;
    background: linear-gradient(145deg, #0d3222 0%, #0f3a27 55%, #0c2b1e 100%);
    border: 1px solid rgba(220,245,232,0.08);
    border-radius: 28px;
    box-shadow: 0 28px 80px -24px rgba(14,53,36,0.32);
    position: relative;
    overflow: hidden;
    min-height: calc(100vh - 56px);
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    justify-items: center;
    padding: 64px 7vw;
  }

  .cup-eyebrow {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #78c69a;
    margin-bottom: 20px;
    display: inline-block;
  }

  .cup-hero-text {
    display: flex;
    flex-direction: column;
    position: relative;
    z-index: 2;
    justify-self: start;
  }

  .cup-line1, .cup-line2, .cup-line3 {
    font-size: clamp(2.4rem, 4.5vw, 4.2rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.05;
    white-space: nowrap;
  }

  .cup-line1 { color: rgba(220,245,232,0.82); }
  .cup-line2 { color: #e8f5ee; }
  .cup-line3 { color: rgba(220,245,232,0.82); }

  .cup-hero-tagline {
    margin-top: 28px;
    font-size: clamp(0.86rem, 1vw, 0.96rem);
    font-weight: 400;
    color: rgba(220,245,232,0.72);
    line-height: 1.8;
    max-width: 29rem;
  }
  .cup-hero-tagline strong {
    color: #eefaf3;
    font-weight: 600;
  }

  .cup-hero-media {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    position: relative;
    z-index: 2;
    justify-self: end;
    align-self: center;
    padding-right: 4vw;
  }

  @keyframes floatCup {
    0%, 100% { transform: translateY(0px) rotate(-1deg); }
    50%       { transform: translateY(-20px) rotate(1deg); }
  }

  .cup-wrap {
    animation: floatCup 4.5s ease-in-out infinite;
    filter: drop-shadow(0 50px 70px rgba(0,0,0,0.55));
  }

  .cup-wrap img {
    width: clamp(150px, 18vw, 260px);
    height: auto;
    display: block;
  }

  .cup-blob {
    position: absolute;
    width: 650px;
    height: 650px;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.25;
    pointer-events: none;
    z-index: 0;
  }
  .cup-blob-1 {
    background: radial-gradient(circle, #22C55E 0%, transparent 70%);
    top: -250px; left: -250px;
  }
  .cup-blob-2 {
    background: radial-gradient(circle, #4ADE80 0%, transparent 70%);
    bottom: -250px; right: -200px;
  }

  .cup-mouse-light {
    position: absolute;
    width: 480px;
    height: 480px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(74,222,128,0.22) 0%, transparent 70%);
    filter: blur(70px);
    pointer-events: none;
    z-index: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .cup-wrap { animation: none; }
  }

  @media (max-width: 768px) {
    .cup-hero-wrapper {
      padding: 20px 16px 24px 16px;
      position: relative;
      z-index: 20;
    }

    .cup-hero {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      border-radius: 24px;
      min-height: unset;
      padding: 48px 28px 52px;
      text-align: left;
      gap: 32px;
    }

    .cup-hero-text { align-items: flex-start; }

    .cup-line1, .cup-line2, .cup-line3 {
      font-size: clamp(1.75rem, 7.2vw, 2.2rem);
      white-space: normal;
      text-align: left;
      line-height: 1.15;
      letter-spacing: -0.02em;
    }

    .cup-hero-tagline {
      text-align: left;
      max-width: 100%;
      font-size: 0.95rem;
      margin-top: 20px;
    }

    .cup-hero-media { width: 100%; justify-content: center; padding-right: 0; }

    .cup-wrap {
      width: 100%;
      display: flex;
      justify-content: center;
      animation: none;
      filter: drop-shadow(0 30px 50px rgba(0,0,0,0.45));
    }

    .cup-wrap img {
      width: min(42vw, 170px);
      max-width: 100%;
      height: auto;
      margin: 0 auto;
      display: block;
    }

    .cup-mouse-light { display: none; }
    .cup-blob { width: 300px; height: 300px; }
    .cup-blob-1 { top: -100px; left: -100px; }
    .cup-blob-2 { bottom: -100px; right: -80px; }
  }
`;

export default function HeroSection() {
  const heroRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    let t;
    const debounced = () => { clearTimeout(t); t = setTimeout(check, 150); };
    window.addEventListener('resize', debounced);
    return () => { window.removeEventListener('resize', debounced); clearTimeout(t); };
  }, []);

  const rawProgress = useMotionValue(0);

  useEffect(() => {
    if (isMobile) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = heroRef.current;
    if (!el) return;

    let cachedTop = 0;
    let cachedHeight = 0;
    const measure = () => {
      let top = 0;
      let node = el;
      while (node) {
        top += node.offsetTop;
        node = node.offsetParent;
      }
      cachedTop = top;
      cachedHeight = el.offsetHeight;
    };
    measure();

    let rafId = null;
    const update = () => {
      rafId = null;
      const scrollY = window.__smoother ? window.__smoother.scrollTop() : window.scrollY;
      const viewH = window.innerHeight;
      const progress = (scrollY - cachedTop + viewH) / (cachedHeight + viewH);
      rawProgress.set(Math.min(1, Math.max(0, progress)));
    };
    const onScroll = () => {
      if (rafId == null) rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, [isMobile, rawProgress]);

  const cupY = useTransform(rawProgress, [0, 1], [0, -70]);
  const blobY = useSpring(useTransform(rawProgress, [0, 1], [0, 70]), {
    stiffness: 120,
    damping: 22,
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    if (isMobile) return;
    mouseX.set(e.nativeEvent.offsetX);
    mouseY.set(e.nativeEvent.offsetY);
  };

  return (
    <>
      <style>{styles}</style>

      <div className="cup-hero-wrapper">
        <section
          className="cup-hero"
          ref={heroRef}
          onMouseMove={handleMouseMove}
          aria-label="360 degree integrated media consultancy overview"
        >
          <motion.div className="cup-blob cup-blob-1" style={isMobile ? {} : { y: blobY }} aria-hidden="true" />
          <div className="cup-blob cup-blob-2" aria-hidden="true" />

          {!isMobile && (
            <motion.div
              className="cup-mouse-light"
              aria-hidden="true"
              style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
            />
          )}

          <div className="cup-hero-text">
            <span className="cup-eyebrow">Dubai · 360° Consultancy</span>
            <h2 className="cup-line1">A 360° Integrated</h2>
            <p className="cup-line2">Media Consultancy</p>
            <p className="cup-line3">For Brands That Lead</p>

            <p className="cup-hero-tagline">
              Dubai-based media consultancy delivering{' '}
              <strong>strategy, digital, production</strong>{' '}
              and events across UAE, KSA, Qatar, Kuwait, Oman&nbsp;&amp;&nbsp;India.
            </p>
          </div>

          <div className="cup-hero-media">
            {isMobile ? (
              <div className="cup-wrap">
                <img
                  src="/images/cup.webp"
                  alt="Halloon Media branded cup"
                  width="260"
                  height="340"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ) : (
              <motion.div style={{ y: cupY }}>
                <div className="cup-wrap">
                  <img
                    src="/images/cup.webp"
                    alt="Halloon Media branded cup"
                    width="260"
                    height="340"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
