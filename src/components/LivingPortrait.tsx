import { useEffect, useRef, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface LivingPortraitProps {
  /** Verified transparent cutout portrait asset of Radwa Sengr. */
  src: string;
  alt: string;
  /** Ref to the Hero <section> used for scroll parallax and pointer tracking. */
  sectionRef: RefObject<HTMLElement | null>;
  /**
   * Optional future upgrade slot:
   * Pass 59 pixel-aligned expression WebP frames of Radwa (or her own 3D avatar)
   * to upgrade this component into a WebGL deformable-sheet portrait.
   */
  expressionFrames?: string[];
}

const LERP = 0.09;

export default function LivingPortrait({
  src,
  alt,
  sectionRef,
}: LivingPortraitProps) {
  const prefersReduced = useReducedMotion();

  // Layer 3 DOM refs (direct rAF updates, zero React state re-renders per pixel)
  const tiltRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  // Layer 2: Scroll parallax tied to the Hero <section>
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  // Layer 3: Cursor tracking 3D tilt + magnetic translation + opposite-drift halo
  useEffect(() => {
    if (prefersReduced) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = 0;

    const tick = () => {
      current.x += (target.x - current.x) * LERP;
      current.y += (target.y - current.y) * LERP;

      const tx = current.x * 18;
      const ty = current.y * 14;
      const rotateY = current.x * 12;
      const rotateX = -current.y * 10;

      if (tiltRef.current) {
        tiltRef.current.style.transform = `perspective(950px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      }

      if (haloRef.current) {
        // Drift slightly opposite the cursor for depth
        const hx = -current.x * 26;
        const hy = -current.y * 20;
        haloRef.current.style.transform = `translate3d(${hx.toFixed(2)}px, ${hy.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const heroEl = sectionRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Normalize pointer relative to Hero center, clamped to [-1, 1]
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const heroEl = sectionRef.current;
    // Listen on Hero section AND window so tracking stays smooth everywhere
    heroEl?.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      heroEl?.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [prefersReduced, sectionRef]);

  return (
    /* Layer 2: Scroll Parallax Wrapper */
    <motion.div
      style={{
        y: prefersReduced ? 0 : parallaxY,
        scale: prefersReduced ? 1 : parallaxScale,
        willChange: 'transform',
      }}
      className="w-full pointer-events-none"
    >
      {/* Layer 3: Cursor Tracking 3D Tilt + Magnet Wrapper */}
      <div
        ref={tiltRef}
        className="relative w-full pointer-events-none"
        style={{
          willChange: 'transform',
          transformStyle: 'preserve-3d',
          transform:
            'perspective(950px) translate3d(0px, 0px, 0) rotateX(0deg) rotateY(0deg)',
        }}
      >
        {/* Subtle cursor-reactive rim/glow halo behind portrait */}
        <div
          ref={haloRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 sm:-inset-14 -z-10 rounded-full opacity-70 blur-3xl"
          style={{
            willChange: 'transform',
            background:
              'radial-gradient(circle at 38% 35%, rgba(187, 204, 215, 0.22) 0%, rgba(138, 43, 126, 0.16) 45%, rgba(12, 12, 12, 0) 74%)',
          }}
        />

        {/* Layer 4: Continuous Idle Breathing Float Wrapper */}
        <div
          className={
            prefersReduced
              ? 'relative w-full'
              : 'portrait-float relative w-full'
          }
          style={{ willChange: 'transform' }}
          onContextMenu={(e) => e.preventDefault()}
        >
          <motion.img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.75,
              delay: 0.25,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="w-full h-auto object-contain select-none block"
            style={{
              pointerEvents: 'none',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              WebkitTouchCallout: 'none',
              WebkitUserDrag: 'none',
              filter: 'drop-shadow(0 18px 36px rgba(0, 0, 0, 0.55))',
              maskImage:
                'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, black 82%, transparent 100%)',
            } as React.CSSProperties}
          />
        </div>
      </div>
    </motion.div>
  );
}
