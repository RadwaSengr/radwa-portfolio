import { useRef } from 'react';
import { FileText } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import LivingPortrait from '../components/LivingPortrait';
import { HERO_PORTRAIT } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function HeroSection({ onOpenCv }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[620px] overflow-x-clip flex flex-col justify-between bg-[#0C0C0C]"
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="relative z-30 w-full">
        <nav
          aria-label="Primary navigation"
          className="relative z-30 flex items-center justify-between w-full px-6 md:px-10 pt-6 md:pt-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Giant Heading (Layer 0 behind portrait) */}
      <div className="relative z-0 pointer-events-none w-full overflow-x-clip px-3 sm:px-5 md:px-8 mt-6 sm:mt-4 md:-mt-5 text-center select-none">
        <FadeIn delay={0.15} y={40}>
          <h1
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full"
            style={{
              fontSize: 'clamp(2.85rem, 13.8vw, 15.5vw)',
            }}
          >
            Hi, i&apos;m radwa
          </h1>
        </FadeIn>
      </div>

      {/* Layer 1 — Fixed Anchor Wrapper (positioning, responsive width, z-index ONLY) */}
      <div className="pointer-events-none absolute left-1/2 top-[55%] z-20 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[320px] md:w-[370px] lg:w-[clamp(380px,52vh,460px)] max-w-[88vw]">
        <LivingPortrait
          src={HERO_PORTRAIT}
          alt="Radwa Sengr portrait"
          sectionRef={heroRef}
        />
      </div>

      {/* Ambient dark gradient veil behind bottom controls for crisp contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[25]"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,12,12,0) 0%, rgba(12,12,12,0.72) 55%, rgba(12,12,12,0.96) 100%)',
        }}
      />

      {/* Bottom Bar */}
      <div className="relative z-30 flex items-end justify-between gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[170px] sm:max-w-[230px] md:max-w-[280px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a frontend developer crafting fast, bilingual web systems
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/35 bg-[#0C0C0C]/70 backdrop-blur-sm px-4 py-2 sm:px-5 sm:py-2.5 text-[#D7E2EA] font-medium uppercase tracking-widest text-[10px] sm:text-xs whitespace-nowrap transition-colors duration-200 hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>View CV</span>
            </button>
            <ContactButton />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
