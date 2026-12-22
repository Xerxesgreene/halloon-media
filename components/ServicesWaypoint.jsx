'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import BlurFadeIn, { BlurFadeStagger } from './BlurFadeIn';

const bgStyles = `
  @keyframes blobDrift1 {
    0%,100% { transform: translate3d(0px, 0px, 0) scale(1); }
    50%     { transform: translate3d(40px, -30px, 0) scale(1.08); }
  }
  @keyframes blobDrift2 {
    0%,100% { transform: translate3d(0px, 0px, 0) scale(1); }
    50%     { transform: translate3d(-50px, 28px, 0) scale(1.06); }
  }
  @media (prefers-reduced-motion: reduce) {
    .srv-ambient-blob { animation: none !important; }
  }
`;

function AmbientBackground() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: bgStyles }} />
      <div className="absolute inset-0 pointer-events-none" style={{ overflow: 'clip' }} aria-hidden="true">
        <div
          className="srv-ambient-blob"
          style={{
            position: 'absolute', top: '-8%', left: '-8%',
            width: '520px', height: '520px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(45,95,77,0.16) 0%, rgba(45,95,77,0.05) 50%, transparent 75%)',
            animation: 'blobDrift1 22s ease-in-out infinite',
          }}
        />
        <div
          className="srv-ambient-blob"
          style={{
            position: 'absolute', top: '35%', right: '-10%',
            width: '460px', height: '460px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(71,135,111,0.14) 0%, rgba(71,135,111,0.04) 50%, transparent 75%)',
            animation: 'blobDrift2 26s ease-in-out infinite',
          }}
        />
        <div
          className="srv-ambient-blob"
          style={{
            position: 'absolute', bottom: '-6%', left: '12%',
            width: '480px', height: '480px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(109,176,149,0.14) 0%, rgba(109,176,149,0.04) 50%, transparent 75%)',
            animation: 'blobDrift1 24s ease-in-out infinite reverse',
          }}
        />
        <svg className="absolute inset-0 w-full h-full" style={{ minHeight: '100%', opacity: 0.14 }} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="slantPattern" width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#2D5F4D" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#slantPattern)" />
        </svg>
      </div>
    </>
  );
}

const services = [
  {
    title: 'Brand Development',
    description: 'We craft identities that transcend aesthetics. From core positioning to every visual touchpoint, we engineer brands that resonate deeply and stand apart in crowded markets.',
    features: ['Logo & Monogram Design', 'Brand Strategy & Positioning', 'Style Guides & Brand Books', 'Tone of Voice & Messaging'],
    image: '/services/1.webp', color: '#2D5F4D', position: 'left',
  },
  {
    title: 'Digital Solutions',
    description: 'We build data-driven digital ecosystems that attract, nurture, and convert your ideal customers. Our integrated approach combines SEO, paid media, and content strategy into a unified system.',
    features: ['Social Media Strategy', 'SEO & Content Marketing', 'Paid Ads & Retargeting', 'Lead Generation Funnels', 'Brand Activation Campaigns'],
    image: '/services/2.webp', color: '#47876F', position: 'right',
  },
  {
    title: 'Video Production',
    description: 'End-to-end video production from concept to final delivery. We produce commercials, corporate films, and social content that captivates audiences and reinforces your brand narrative.',
    features: ['Commercial Advertisements', 'Corporate & Brand Films', 'Social-Native Content', 'Motion Graphics & Animation', 'Full Post-Production'],
    image: '/services/3.webp', color: '#5A9B82', position: 'left',
  },
  {
    title: 'OOH Advertising',
    description: 'Outdoor advertising that stops people in their tracks. We design and deploy high-impact campaigns across billboards, transit networks, and digital screens.',
    features: ['Billboard & Hoarding Design', 'Transit & Bus Wrap Campaigns', 'Digital Screen Networks', 'Taxi & Vehicle Branding', 'Urban Space Activations'],
    image: '/services/4.webp', color: '#6DB095', position: 'right',
  },
  {
    title: 'Events & Activities',
    description: 'From intimate product launches to large-scale corporate gatherings, we conceptualise and execute events that captivate attendees and amplify your message.',
    features: ['Corporate Events & Conferences', 'Product Launch Experiences', 'Trade Shows & Exhibitions', 'Brand Activation & Pop-ups', 'Entertainment & Cultural Shows'],
    image: '/services/5.webp', color: '#80C4A8', position: 'left',
  },
  {
    title: 'Website Solutions',
    description: 'We design and develop websites that are as performant as they are beautiful. Custom platforms, e-commerce stores, and content-managed sites engineered with user experience at the core.',
    features: ['UI/UX Design & Prototyping', 'Custom Web Development', 'E-commerce Platforms', 'CMS Integration & Management', 'Performance & Maintenance'],
    image: '/services/6.webp', color: '#93D8BB', position: 'right',
  },
];

function DesktopParallaxImage({ service, hovered, setHovered }) {
  const imageCardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imageCardRef,
    offset: ['start end', 'end start'],
  });

  // Subtle, smooth GPU-friendly tilt & scale (no jarring 180° backwards flip)
  const rotateY = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -16]), { stiffness: 90, damping: 24 });
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -6]), { stiffness: 90, damping: 24 });
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.03, 0.92]), { stiffness: 90, damping: 24 });

  return (
    <div
      ref={imageCardRef}
      className="w-full max-w-sm mx-auto md:flex-1"
      style={{ perspective: 1400 }}
    >
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        style={{
          rotateY,
          rotateX,
          scale,
          transformStyle: 'preserve-3d',
          boxShadow: '0 26px 60px -18px rgba(20,50,39,0.28), inset 0 0 0 1px rgba(255,255,255,0.16)',
        }}
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.35 }}
        className="relative rounded-3xl overflow-hidden"
      >
        <div className="relative" style={{ paddingBottom: '133.33%' }}>
          <img
            src={service.image}
            alt={service.title}
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)', transition: 'transform 0.6s ease' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ background: `linear-gradient(145deg, ${service.color}AA, #00000066)`, opacity: hovered ? 0.7 : 0.55, transition: 'opacity 0.4s ease' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, transparent 50%)', opacity: hovered ? 1 : 0, transition: 'opacity 0.4s ease' }}
          />
        </div>
      </motion.div>
    </div>
  );
}

function MobileServiceImage({ service }) {
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="relative rounded-3xl overflow-hidden shadow-xl">
        <div className="relative" style={{ paddingBottom: '133.33%' }}>
          <img
            src={service.image}
            alt={service.title}
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ background: `linear-gradient(145deg, ${service.color}AA, #00000066)`, opacity: 0.55 }}
          />
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ service, index, total, isDesktop }) {
  const [hovered, setHovered] = useState(false);
  const isLeft = service.position === 'left';
  const numLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${isLeft ? '' : 'md:flex-row-reverse'} ${index < total - 1 ? 'pb-20 mb-20 border-b border-forest-800/[0.08]' : ''}`}
    >
      {isDesktop ? (
        <DesktopParallaxImage service={service} hovered={hovered} setHovered={setHovered} />
      ) : (
        <MobileServiceImage service={service} />
      )}

      <div className="w-full md:flex-1 px-4 md:px-0" style={{ maxWidth: '640px' }}>
        <BlurFadeIn delay={0.05} duration={0.55} yOffset={16}>
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs font-semibold tracking-[0.2em]"
              style={{ fontFamily: 'var(--font-bricolage), sans-serif', color: service.color }}
            >
              {numLabel}
            </span>
            <span className="h-px w-8" style={{ backgroundColor: service.color, opacity: 0.5 }} aria-hidden="true" />
          </div>
        </BlurFadeIn>
        <BlurFadeIn delay={0.08} duration={0.65} yOffset={24}>
          <h3
            className="leading-[1.1] tracking-tight mb-5"
            style={{
              fontFamily: 'var(--font-bricolage), sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2.2rem, 4vw, 3.8rem)',
              letterSpacing: '-0.04em',
              color: '#1F3F33',
              textAlign: 'left',
            }}
          >
            {service.title}
          </h3>
        </BlurFadeIn>
        <BlurFadeIn delay={0.14} duration={0.6} yOffset={20}>
          <p
            className="leading-relaxed mb-7"
            style={{
              fontFamily: 'var(--font-bricolage), sans-serif',
              fontWeight: 400,
              fontSize: 'clamp(0.92rem, 1.2vw, 1.05rem)',
              color: '#5C6B62',
              textAlign: 'left',
              maxWidth: '100%',
            }}
          >
            {service.description}
          </p>
        </BlurFadeIn>
        <BlurFadeStagger staggerDelay={0.06} duration={0.45} yOffset={16}>
          {service.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3 text-left mb-2">
              <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: service.color }} aria-hidden="true" />
              <span className="text-[#1F3F33] text-sm md:text-base leading-relaxed" style={{ fontFamily: 'var(--font-bricolage), sans-serif' }}>
                {feature}
              </span>
            </div>
          ))}
        </BlurFadeStagger>
      </div>
    </motion.div>
  );
}

export default function ServicesWaypoint() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section
      id="services"
      className="relative"
      style={{ background: '#F0EBE3', paddingTop: '100px', paddingBottom: '120px' }}
    >
      <AmbientBackground />

      <div className="relative z-10 mb-16 md:mb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <BlurFadeIn delay={0} duration={0.65} yOffset={28}>
            <span
              style={{
                fontFamily: 'var(--font-bricolage), sans-serif',
                display: 'inline-block',
                fontSize: '0.72rem', fontWeight: 600,
                letterSpacing: '0.22em', textTransform: 'uppercase',
                color: '#47876F', marginBottom: '20px',
              }}
            >
              OUR SERVICES
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-bricolage), sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(2.2rem, 4.5vw, 4.2rem)',
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                color: '#1F3F33',
                margin: 0,
              }}
            >
              Complete Solutions<br />
              For Every{' '}
              <span
                style={{
                  fontFamily: 'var(--font-dm-serif), serif',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  color: '#47876F',
                  letterSpacing: '-0.03em',
                }}
              >
                Need
              </span>
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-bricolage), sans-serif',
                fontWeight: 400,
                fontSize: '0.92rem',
                color: '#5C6B62',
                maxWidth: '440px',
                margin: '20px auto 0',
                lineHeight: 1.75,
                textAlign: 'center',
              }}
            >
              From brand strategy to digital execution, we offer end-to-end services designed to elevate your brand and drive meaningful growth.
            </p>
          </BlurFadeIn>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={index}
            total={services.length}
            isDesktop={isDesktop}
          />
        ))}
      </div>
    </section>
  );
}
