import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  Code2,
  Globe,
  Layers,
  Trophy,
  Users,
  Smartphone,
  BarChart3,
  GraduationCap,
} from 'lucide-react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/portfolioData';

const BADGE_ICONS = [
  Code2,
  Globe,
  Layers,
  Trophy,
  Users,
  Smartphone,
  BarChart3,
  GraduationCap,
];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    const updateOffset = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const next = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(next);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [prefersReduced]);

  const row1Items = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2Items = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  const row1Transform = prefersReduced
    ? 'translateX(-120px)'
    : `translateX(${offset - 200}px)`;
  const row2Transform = prefersReduced
    ? 'translateX(-120px)'
    : `translateX(${-(offset - 200)}px)`;

  return (
    <section
      ref={sectionRef}
      aria-label="Featured work and capabilities marquee"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden select-none"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1 — moves RIGHT */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: row1Transform,
            willChange: 'transform',
            marginLeft: '-480px',
          }}
        >
          {row1Items.map((tile, idx) => (
            <div
              key={`${tile.id}-${idx}`}
              className="relative shrink-0 w-[280px] h-[180px] sm:w-[420px] sm:h-[270px] rounded-2xl overflow-hidden border border-[#D7E2EA]/12 group"
              style={{ background: tile.bg }}
            >
              <img
                src={tile.image}
                alt={tile.alt}
                loading="lazy"
                decoding="async"
                className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                  tile.fit === 'contain'
                    ? 'object-contain p-8 sm:p-10'
                    : 'object-cover object-center'
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm sm:text-base leading-tight truncate">
                    {tile.title}
                  </p>
                  <p className="text-[#D7E2EA]/75 text-[11px] sm:text-xs font-light uppercase tracking-wider truncate">
                    {tile.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 — moves LEFT */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: row2Transform,
            willChange: 'transform',
            marginLeft: '-240px',
          }}
        >
          {row2Items.map((badge, idx) => {
            const Icon = BADGE_ICONS[idx % BADGE_ICONS.length];
            return (
              <div
                key={`${badge.label}-${idx}`}
                className="relative shrink-0 w-[280px] h-[180px] sm:w-[420px] sm:h-[270px] rounded-2xl border border-[#D7E2EA]/12 bg-[#121317] p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-20 blur-3xl"
                  style={{ background: badge.accent }}
                />
                <div
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl border border-white/10 bg-white/[0.04] flex items-center justify-center"
                  style={{ color: badge.accent }}
                >
                  <Icon className="w-5 h-5 sm:w-7 sm:h-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-white font-bold uppercase tracking-tight text-xl sm:text-3xl leading-tight">
                    {badge.label}
                  </p>
                  <p className="text-[#D7E2EA]/65 text-xs sm:text-sm uppercase tracking-widest mt-1">
                    {badge.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
