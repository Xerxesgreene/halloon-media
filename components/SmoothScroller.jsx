'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function SmoothScroller({ children }) {
  const smootherRef = useRef(null);

  useEffect(() => {
    if (smootherRef.current) return;

    // Respect user reduced-motion preference and skip heavy smoothing on touch devices
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    smootherRef.current = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.0,
      effects: false,
      smoothTouch: 0,
      ignoreMobileResize: true,
    });

    window.__smoother = smootherRef.current;
    ScrollTrigger.refresh();

    return () => {
      smootherRef.current?.kill();
      smootherRef.current = null;
      window.__smoother = null;
    };
  }, []);

  return (
    <div id="smooth-wrapper" style={{ overflow: 'hidden' }}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
