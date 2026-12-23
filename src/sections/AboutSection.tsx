import { Code2, FileText, GraduationCap, Languages, Trophy } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';

interface AboutSectionProps {
  onOpenCv: () => void;
}

const ABOUT_PARAGRAPH =
  "Frontend developer and Business Information Systems undergraduate (graduating September 2027) building bilingual, responsive interfaces in React, Next.js, TypeScript, and JavaScript. Top 5 finalist in a national AI hackathon and team lead of ReNova in the GenAI Open Agent Hackathon. Beyond the interface: JWT auth, Express APIs, and SQLite schemas. Let's build something incredible together!";

export default function AboutSection({ onOpenCv }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Decorative Corner Badges (minimal dark glass tech accents) */}
      {/* Top-Left */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden md:block absolute top-16 left-6 lg:left-14 z-10 pointer-events-none"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] backdrop-blur-md px-5 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] -rotate-3">
          <div className="w-10 h-10 rounded-xl bg-[#60A5FA]/15 text-[#60A5FA] flex items-center justify-center">
            <Code2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold leading-tight">&lt;/&gt;</p>
            <p className="text-[#D7E2EA]/65 text-[11px] uppercase tracking-widest">
              React / Next.js
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Bottom-Left */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden md:block absolute bottom-20 left-8 lg:left-16 z-10 pointer-events-none"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] backdrop-blur-md px-5 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] rotate-2">
          <div className="w-10 h-10 rounded-xl bg-[#C084FC]/15 text-[#C084FC] flex items-center justify-center">
            <Languages className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold leading-tight">AR / EN</p>
            <p className="text-[#D7E2EA]/65 text-[11px] uppercase tracking-widest">
              RTL &amp; Bilingual
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Top-Right */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="hidden md:block absolute top-20 right-6 lg:right-14 z-10 pointer-events-none"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] backdrop-blur-md px-5 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] rotate-3">
          <div className="w-10 h-10 rounded-xl bg-[#F472B6]/15 text-[#F472B6] flex items-center justify-center">
            <Trophy className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold leading-tight">Top 5</p>
            <p className="text-[#D7E2EA]/65 text-[11px] uppercase tracking-widest">
              AI Hackathon
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Bottom-Right */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="hidden md:block absolute bottom-20 right-8 lg:right-16 z-10 pointer-events-none"
      >
        <div className="flex items-center gap-3 rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] backdrop-blur-md px-5 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] -rotate-2">
          <div className="w-10 h-10 rounded-xl bg-[#34D399]/15 text-[#34D399] flex items-center justify-center">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold leading-tight">BIS · 2027</p>
            <p className="text-[#D7E2EA]/65 text-[11px] uppercase tracking-widest">
              BHI · Egypt
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Center Content */}
      <div className="relative z-20 flex flex-col items-center gap-16 sm:gap-20 md:gap-24 max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_PARAGRAPH}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[620px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        {/* Compact mobile badge strip */}
        <div className="flex md:hidden flex-wrap justify-center gap-2 -mt-6">
          {['React / Next.js', 'AR / EN RTL', 'Top 5 AI Hackathon', 'BIS · 2027'].map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-[#D7E2EA]/15 bg-white/[0.03] px-3.5 py-1.5 text-[11px] uppercase tracking-widest text-[#D7E2EA]/80"
              >
                {item}
              </span>
            )
          )}
        </div>

        {/* Action Buttons */}
        <FadeIn delay={0.15} y={20}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ContactButton />
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA]/50 px-6 py-3 sm:px-7 sm:py-3.5 text-[#D7E2EA] font-medium uppercase tracking-widest text-xs sm:text-sm whitespace-nowrap transition-colors duration-200 hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
            >
              <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>View CV</span>
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
