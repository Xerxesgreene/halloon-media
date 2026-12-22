'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Image from 'next/image';

const navItems = [
  { label: 'About',    href: '#about-section' },
  { label: 'Services', href: '#services' },
  { label: 'Clients',  href: '#clients' },
];

function handleAnchorClick(e, href, onAfter) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
  e.preventDefault();
  if (window.__smoother?.scrollTo) {
    window.__smoother.scrollTo(href, true);
  } else {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  }
  onAfter?.();
}

function SplitHoverText({ text }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      className="split-text-wrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={text}
    >
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="split-char"
          animate={hovered ? { y: -2, opacity: 1 } : { y: 0, opacity: 0.78 }}
          transition={{
            duration: 0.22,
            delay: hovered ? i * 0.025 : (text.length - i) * 0.012,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

function MagneticNavItem({ item, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.22);
    y.set((e.clientY - cy) * 0.22);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{ x: springX, y: springY }}
      className="magnetic-wrap"
    >
      <a
        href={item.href}
        onClick={(e) => handleAnchorClick(e, item.href)}
        className="nav-link-btn"
      >
        <SplitHoverText text={item.label} />
        <span className="nav-link-line" />
      </a>
    </motion.div>
  );
}

function MobileMenu({ onClose }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  if (!mounted) return null;

  const overlay = (
    <div className="mobile-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <div className="mobile-top">
        <a
          href="#hero"
          className="logo-btn"
          aria-label="Halloon Media home"
          onClick={(e) => handleAnchorClick(e, '#hero', onClose)}
        >
          <div className="logo-img-wrap">
            <Image src="/h3.webp" alt="Halloon Media" fill className="object-contain" />
          </div>
        </a>
        <button
          type="button"
          className="mobile-close-btn"
          onClick={onClose}
          aria-label="Close navigation menu"
        >
          <span className="mobile-close-icon" aria-hidden="true">✕</span>
        </button>
      </div>

      <nav className="mobile-nav-body" aria-label="Mobile navigation">
        {[...navItems, { label: 'Contact', href: '#contact' }].map((item, i, arr) => (
          <div key={item.label} className="mobile-item">
            <a
              href={item.href}
              className="mobile-nav-btn"
              onClick={(e) => handleAnchorClick(e, item.href, onClose)}
            >
              <span className="mobile-num" aria-hidden="true">0{i + 1}</span>
              <span className="mobile-label">{item.label}</span>
            </a>
            {i < arr.length - 1 && <div className="mobile-divider" />}
          </div>
        ))}
      </nav>
    </div>
  );

  return createPortal(overlay, document.body);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = null;
    const updateScroll = () => {
      rafId = null;
      const y = window.__smoother ? window.__smoother.scrollTop() : window.scrollY;
      setScrolled(y > 40);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0);
    };
    const onScroll = () => {
      if (rafId == null) rafId = requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <style>{`
        .scroll-bar {
          position: fixed;
          top: 0; left: 0;
          height: 2px;
          background: linear-gradient(90deg, #4a7c59, #8fbc8f);
          z-index: 100;
          transform-origin: left;
          box-shadow: 0 0 8px rgba(74,124,89,0.6);
          pointer-events: none;
        }

        .nav-outer {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 50;
          padding: 14px 24px 0;
          transition: padding 0.4s cubic-bezier(0.22,1,0.36,1);
          font-family: var(--font-bricolage), sans-serif;
        }
        .nav-outer.scrolled { padding: 8px 24px 0; }

        .nav-shell {
          margin: 0 auto;
          max-width: 920px;
          border-radius: 100px;
          background: rgba(247,243,238,0.62);
          backdrop-filter: blur(20px) saturate(160%);
          -webkit-backdrop-filter: blur(20px) saturate(160%);
          border: 1px solid rgba(31,63,51,0.09);
          box-shadow: 0 8px 28px rgba(20,50,39,0.06), 0 1px 0 rgba(255,255,255,0.6) inset;
          transition: background 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
          position: relative;
          overflow: hidden;
        }
        .nav-shell::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(135deg, rgba(255,255,255,0.28) 0%, transparent 60%);
          pointer-events: none;
        }
        .nav-outer.scrolled .nav-shell {
          background: rgba(247,243,238,0.92);
          box-shadow: 0 14px 40px rgba(20,50,39,0.1), 0 1px 0 rgba(255,255,255,0.75) inset;
          border-color: rgba(31,63,51,0.12);
        }

        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 20px;
          transition: padding 0.4s cubic-bezier(0.22,1,0.36,1);
        }
        .nav-outer.scrolled .nav-inner { padding: 7px 20px; }

        .logo-btn {
          display: flex; align-items: center; gap: 12px;
          background: none; border: none; cursor: pointer; position: relative;
          text-decoration: none;
        }
        .logo-img-wrap {
          position: relative; width: 30px; height: 30px; flex-shrink: 0;
          border-radius: 8px; overflow: hidden;
          background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.25);
        }
        .logo-shimmer {
          position: absolute; inset: 0;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.45) 50%, transparent 60%);
          transform: translateX(-100%); transition: none; pointer-events: none; z-index: 2;
        }
        .logo-btn:hover .logo-shimmer { transform: translateX(100%); transition: transform 0.55s ease; }
        .logo-text {
          font-family: var(--font-bricolage), sans-serif; font-size: 14px; font-weight: 700;
          color: #1a2e1e; letter-spacing: -0.02em; line-height: 1;
        }
        .logo-dot {
          display: inline-block; width: 5px; height: 5px; border-radius: 50%;
          background: #4a7c59; margin-left: 1px; vertical-align: middle;
          position: relative; top: -1px; box-shadow: 0 0 6px rgba(74,124,89,0.6);
        }

        .nav-desktop-links { display: flex; align-items: center; gap: 4px; }
        .magnetic-wrap { position: relative; }
        .nav-link-btn {
          position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px;
          padding: 6px 13px; background: none; border: none; cursor: pointer;
          font-family: var(--font-bricolage), sans-serif; font-size: 13px; font-weight: 500;
          color: #2d4a31; letter-spacing: 0.01em; transition: color 0.2s;
          text-decoration: none;
        }
        .nav-link-btn:hover { color: #1a2e1e; }
        .nav-link-btn:focus-visible, .cta-btn:focus-visible, .logo-btn:focus-visible {
          outline: 2px solid #4a7c59;
          outline-offset: 3px;
          border-radius: 100px;
        }
        .split-text-wrap { display: inline-flex; }
        .split-char { display: inline-block; }
        .nav-link-line {
          display: block; height: 1.5px; width: 0;
          background: linear-gradient(90deg, #4a7c59, #8fbc8f); border-radius: 2px;
          transition: width 0.3s cubic-bezier(0.22,1,0.36,1); align-self: flex-start;
          box-shadow: 0 0 6px rgba(74,124,89,0.4);
        }
        .nav-link-btn:hover .nav-link-line { width: 100%; }

        .cta-btn-wrap { margin-left: 12px; position: relative; }
        .cta-btn {
          display: inline-block;
          position: relative; padding: 9px 20px; border-radius: 100px;
          background: #2d4a31; color: #f0ebe3;
          font-family: var(--font-bricolage), sans-serif; font-size: 12.5px; font-weight: 600;
          letter-spacing: 0.02em; border: none; cursor: pointer; overflow: hidden;
          text-decoration: none;
          transition: color 0.3s, box-shadow 0.3s, transform 0.2s;
          box-shadow: 0 4px 16px rgba(45,74,49,0.35), 0 1px 0 rgba(255,255,255,0.12) inset;
        }
        .cta-btn:hover { box-shadow: 0 8px 28px rgba(45,74,49,0.5), 0 1px 0 rgba(255,255,255,0.12) inset; transform: translateY(-1px); }
        .cta-btn:active { transform: translateY(0); }
        .cta-liquid {
          position: absolute; inset: 0; background: linear-gradient(135deg, #4a7c59, #3d6647);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.22,1,0.36,1); border-radius: inherit;
        }
        .cta-btn:hover .cta-liquid { transform: scaleX(1); }
        .cta-label { position: relative; z-index: 1; }

        .hamburger-btn {
          display: none; background: rgba(45,74,49,0.08); border: 1px solid rgba(45,74,49,0.12);
          cursor: pointer; width: 44px; height: 44px; align-items: center; justify-content: center;
          border-radius: 50%; transition: background 0.2s;
        }
        .hamburger-btn:hover { background: rgba(45,74,49,0.14); }
        .burger-lines { display: flex; flex-direction: column; gap: 5px; }
        .burger-line { display: block; height: 1.5px; background: #2d4a31; border-radius: 2px; }
        .burger-line:nth-child(1) { width: 20px; }
        .burger-line:nth-child(2) { width: 14px; }

        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: #f0ebe3;
          display: flex;
          flex-direction: column;
          font-family: var(--font-bricolage), sans-serif;
        }
        .mobile-top {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 24px; border-bottom: 1px solid rgba(45,74,49,0.08); flex-shrink: 0;
        }
        .mobile-close-btn {
          background: rgba(45,74,49,0.06); border: 1px solid rgba(45,74,49,0.12);
          width: 40px; height: 40px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: background 0.2s, transform 0.3s;
        }
        .mobile-close-btn:hover { background: rgba(45,74,49,0.12); transform: rotate(90deg); }
        .mobile-close-icon { font-size: 16px; color: #2d4a31; line-height: 1; }

        .mobile-nav-body {
          flex: 1; display: flex; flex-direction: column;
          justify-content: flex-start; padding: 8px 24px 0;
        }
        .mobile-item { width: 100%; }
        .mobile-nav-btn {
          width: 100%; display: flex; align-items: center; gap: 16px;
          padding: 18px 0; background: none; border: none; cursor: pointer; text-align: left;
          text-decoration: none;
        }
        .mobile-num {
          font-family: var(--font-dm-sans), sans-serif; font-size: 10px; font-style: italic;
          color: rgba(45,74,49,0.45); letter-spacing: 0.08em; min-width: 20px; flex-shrink: 0;
        }
        .mobile-label {
          font-family: var(--font-bricolage), sans-serif;
          font-size: clamp(22px, 5.5vw, 30px); font-weight: 700;
          color: #1a2e1e; letter-spacing: -0.025em; line-height: 1; flex: 1; text-align: left;
        }
        .mobile-divider {
          height: 1px; background: linear-gradient(90deg, rgba(45,74,49,0.1), transparent);
        }

        @media (max-width: 768px) {
          .nav-outer { padding: 0 !important; }
          .nav-shell {
            border-radius: 0 !important; max-width: 100% !important;
            background: #f0ebe3 !important; backdrop-filter: none !important;
            border: none !important; border-bottom: 1px solid rgba(45,74,49,0.08) !important;
            box-shadow: none !important;
          }
          .nav-shell::before { display: none; }
          .nav-inner { padding: 14px 20px !important; }
          .nav-desktop-links { display: none !important; }
          .hamburger-btn { display: flex !important; }
          .logo-text { display: none !important; }
          .scroll-bar { display: none; }
          .logo-img-wrap { width: 38px !important; height: 38px !important; }
        }
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
          .logo-text { display: inline !important; }
        }
      `}</style>

      <div className="scroll-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <header className={`nav-outer${scrolled ? ' scrolled' : ''}`}>
        <nav className="nav-shell" aria-label="Primary navigation">
          <div className="nav-inner">
            <motion.a
              href="#hero"
              className="logo-btn"
              onClick={(e) => handleAnchorClick(e, '#hero')}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="logo-img-wrap">
                <Image src="/h3.webp" alt="Halloon Media" fill className="object-contain" priority />
                <div className="logo-shimmer" aria-hidden="true" />
              </div>
              <span className="logo-text">
                Halloon Media<span className="logo-dot" aria-hidden="true" />
              </span>
            </motion.a>

            <div className="nav-desktop-links">
              {navItems.map((item, i) => (
                <MagneticNavItem key={item.label} item={item} index={i} />
              ))}
              <motion.div
                className="cta-btn-wrap"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href="#contact"
                  className="cta-btn"
                  onClick={(e) => handleAnchorClick(e, '#contact')}
                >
                  <span className="cta-liquid" aria-hidden="true" />
                  <span className="cta-label">Contact Us</span>
                </a>
              </motion.div>
            </div>

            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
            >
              <div className="burger-lines" aria-hidden="true">
                <span className="burger-line" />
                <span className="burger-line" />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </>
  );
}
