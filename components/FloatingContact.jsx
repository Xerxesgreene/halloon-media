'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageCircle, ChevronUp } from 'lucide-react';

export default function FloatingContact() {
  const [visible, setVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mounted, setMounted] = useState(false);
  const visibleRef = useRef(false);
  const topRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let rafId = null;
    const check = () => {
      rafId = null;
      const scrollY = window.__smoother ? window.__smoother.scrollTop() : window.scrollY;
      const nextVisible = scrollY > 80;
      const nextTop = scrollY > 500;
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible;
        setVisible(nextVisible);
      }
      if (nextTop !== topRef.current) {
        topRef.current = nextTop;
        setShowScrollTop(nextTop);
      }
    };
    const onScroll = () => {
      if (rafId == null) rafId = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId != null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    if (window.__smoother) {
      window.__smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const buttons = (
    <div
      style={{
        position: 'fixed',
        right: '24px',
        bottom: '28px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        pointerEvents: 'none',
      }}
    >
      <AnimatePresence>
        {visible && (
          <>
            <motion.a
              key="whatsapp"
              href="https://wa.me/971568056934"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              whileHover={{ scale: 1.08, y: -2 }}
              style={{
                pointerEvents: 'all',
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#25D366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
                textDecoration: 'none',
              }}
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle color="white" size={24} fill="white" aria-hidden="true" />
            </motion.a>

            <motion.a
              key="mail"
              href="mailto:hello@halloonmedia.com"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.25, ease: 'easeOut', delay: 0.05 }}
              whileHover={{ scale: 1.08, y: -2 }}
              style={{
                pointerEvents: 'all',
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: '#1F3F33',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
                textDecoration: 'none',
              }}
              aria-label="Email Halloon Media"
            >
              <Mail color="white" size={22} aria-hidden="true" />
            </motion.a>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scrolltop"
            type="button"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            whileHover={{ scale: 1.08, y: -2 }}
            onClick={scrollToTop}
            style={{
              pointerEvents: 'all',
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: '#2D5F4D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 18px rgba(0,0,0,0.18)',
              cursor: 'pointer',
              border: 'none',
            }}
            aria-label="Scroll to top"
          >
            <ChevronUp color="white" size={22} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );

  if (!mounted) return null;
  return createPortal(buttons, document.body);
}
