import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Award, Github } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onOpenCertificate: (certificateId: string) => void;
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onOpenCertificate: (certificateId: string) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  onOpenCertificate,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="relative flex items-start justify-center min-h-[75vh] md:h-[85vh] mb-8 md:mb-0"
    >
      <motion.article
        className="md:sticky md:top-24 lg:top-28 w-full max-w-6xl rounded-[32px] sm:rounded-[44px] md:rounded-[56px] border-2 border-[#D7E2EA]/85 bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        style={{
          top: prefersReduced ? undefined : `calc(5.5rem + ${index * 20}px)`,
          scale: prefersReduced ? 1 : scale,
          transformOrigin: 'top center',
        }}
      >
        {/* Top Row: Number, Details, Actions */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-5 sm:pb-6">
          <div className="flex items-start gap-4 sm:gap-6 min-w-0">
            <span
              className="text-[#D7E2EA] font-black leading-none tracking-tight shrink-0"
              style={{ fontSize: 'clamp(2.4rem, 5.5vw, 5.5rem)' }}
            >
              {project.number}
            </span>

            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#D7E2EA]/60 text-[11px] sm:text-xs font-medium uppercase tracking-widest">
                  {project.label}
                </span>
                {project.statusPill && (
                  <span className="inline-flex items-center rounded-full border border-[#F472B6]/45 bg-[#F472B6]/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#FBCFE8]">
                    {project.statusPill}
                  </span>
                )}
              </div>

              <h3
                className="text-white font-semibold tracking-tight leading-tight"
                style={{ fontSize: 'clamp(1.2rem, 2.3vw, 2rem)' }}
              >
                {project.title}
              </h3>

              <p className="text-[#D7E2EA]/70 font-light text-xs sm:text-sm md:text-[15px] leading-relaxed max-w-2xl">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#D7E2EA]/18 bg-white/[0.04] px-3 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-[#D7E2EA]/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right-aligned verified action pills */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 lg:justify-end">
            {project.liveUrl && <LiveProjectButton href={project.liveUrl} />}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-[#D7E2EA] font-medium uppercase tracking-widest text-[11px] sm:text-xs whitespace-nowrap transition-colors duration-200 hover:bg-white/10 hover:border-[#D7E2EA]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
              >
                <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {project.certificateId && (
              <button
                type="button"
                onClick={() => onOpenCertificate(project.certificateId!)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D7E2EA]/35 px-4 py-2.5 text-[#D7E2EA] font-medium uppercase tracking-widest text-[11px] sm:text-xs whitespace-nowrap transition-colors duration-200 hover:bg-white/10 hover:border-[#D7E2EA]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
              >
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Certificate</span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom Row: Balanced Hero Showcase Frame */}
        <div
          className="relative w-full h-[220px] sm:h-[300px] md:h-[340px] lg:h-[360px] rounded-[24px] sm:rounded-[36px] md:rounded-[44px] overflow-hidden border border-[#D7E2EA]/12 flex items-center justify-center"
          style={{ background: project.accentGradient }}
        >
          {project.mediaType === 'nabd-emblem' ? (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 px-6">
              <div className="w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-[32px] bg-white p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden sm:flex flex-col gap-2.5 max-w-xs">
                <span className="text-[11px] uppercase tracking-widest text-[#FBCFE8]/80 font-medium">
                  Graduation Project · RADWA-FRONTEND
                </span>
                <p className="text-white text-xl md:text-2xl font-semibold leading-snug">
                  Oncology &amp; Women&rsquo;s-Health Clinical Workspace
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.accentHighlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-wider text-white/90"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : project.mediaType === 'renova-emblem' ? (
            <div className="flex flex-col items-center justify-center gap-5 px-6 text-center">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-44 sm:w-60 md:w-72 h-auto object-contain drop-shadow-[0_14px_40px_rgba(244,114,182,0.3)]"
              />
              <div className="flex flex-wrap items-center justify-center gap-2">
                {project.accentHighlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-white/18 bg-white/10 backdrop-blur-sm px-3.5 py-1 text-[11px] uppercase tracking-widest text-white/90"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="relative w-full h-full">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2">
                {project.accentHighlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3 py-1 text-[10px] sm:text-[11px] uppercase tracking-widest text-white/95"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection({
  onOpenCertificate,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-14 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Projects
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              onOpenCertificate={onOpenCertificate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
