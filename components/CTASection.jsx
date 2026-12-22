'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Lightbulb } from 'lucide-react';
import BlurFadeIn from './BlurFadeIn';

function handleAnchorClick(e, href) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
  e.preventDefault();
  if (window.__smoother) {
    window.__smoother.scrollTo(href, true);
  } else {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function CTASection() {
  return (
    <section
      className="relative py-24 md:py-28 px-6 overflow-hidden"
      style={{ fontFamily: 'var(--font-bricolage), sans-serif', background: '#F0EBE3' }}
    >
      <div className="max-w-6xl mx-auto">
        <BlurFadeIn duration={0.7} yOffset={32}>
          <div className="rounded-[32px] md:rounded-[40px] border border-[#78c69a]/20 bg-gradient-to-br from-[#143025] via-[#1a3a2e] to-[#285645] shadow-[0_32px_90px_-20px_rgba(26,58,46,0.42)] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* LEFT CONTENT */}
              <div className="p-10 md:p-16">
                <BlurFadeIn delay={0.1}>
                  <span
                    style={{
                      display: 'inline-block',
                      fontFamily: 'var(--font-bricolage), sans-serif',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                      color: '#78c69a',
                      marginBottom: '20px',
                    }}
                  >
                    Get Started
                  </span>
                </BlurFadeIn>

                <BlurFadeIn delay={0.15}>
                  <h2
                    style={{
                      fontFamily: 'var(--font-bricolage), sans-serif',
                      fontWeight: 800,
                      fontSize: 'clamp(2.2rem, 4vw, 3.6rem)',
                      lineHeight: 1.04,
                      letterSpacing: '-0.04em',
                      color: '#f5f3ed',
                      margin: '0 0 24px',
                    }}
                  >
                    Ready to Transform<br />Your Brand?
                  </h2>
                </BlurFadeIn>

                <BlurFadeIn delay={0.2}>
                  <p
                    style={{
                      fontFamily: 'var(--font-bricolage), sans-serif',
                      fontWeight: 400,
                      fontSize: 'clamp(0.92rem, 1.2vw, 1.05rem)',
                      color: 'rgba(245,243,237,0.75)',
                      lineHeight: 1.85,
                      maxWidth: '400px',
                      margin: '0 0 36px',
                    }}
                  >
                    Let&apos;s begin your journey with a discovery session to finalise
                    design, plan and objectives.
                  </p>
                </BlurFadeIn>

                <BlurFadeIn delay={0.26}>
                  <motion.a
                    href="#contact"
                    onClick={(e) => handleAnchorClick(e, '#contact')}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: '#f5f3ed',
                      color: '#1a3a2e',
                      padding: '14px 32px',
                      borderRadius: '100px',
                      fontFamily: 'var(--font-bricolage), sans-serif',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
                      cursor: 'pointer',
                      textDecoration: 'none',
                    }}
                  >
                    Start Today
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </motion.a>
                </BlurFadeIn>
              </div>

              {/* RIGHT GLOWING BULB */}
              <div className="relative hidden lg:flex items-center justify-center" aria-hidden="true">
                <BlurFadeIn delay={0.3}>
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[240px] h-[240px] bg-[#5eb083]/22 rounded-full blur-[70px]" />
                    <div className="absolute w-[330px] h-[330px] rounded-full border border-white/[0.08]" />
                    <div className="relative w-[248px] h-[248px] rounded-full bg-white/[0.05] backdrop-blur-xl border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center">
                      <Lightbulb className="w-24 h-24 text-[#78c69a]" strokeWidth={1.5} />
                    </div>
                  </div>
                </BlurFadeIn>
              </div>

            </div>
          </div>
        </BlurFadeIn>
      </div>
    </section>
  );
}
