import { Award, Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import {
  CERTIFICATES,
  EDUCATION,
  EXPERIENCE,
  SKILL_GROUPS,
  type CertificateItem,
} from '../data/portfolioData';

interface ExperienceCredentialsSectionProps {
  onOpenCertificate: (cert: CertificateItem) => void;
}

export default function ExperienceCredentialsSection({
  onOpenCertificate,
}: ExperienceCredentialsSectionProps) {
  return (
    <section
      id="credentials"
      className="relative z-20 -mt-10 sm:-mt-12 md:-mt-14 bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto space-y-20 sm:space-y-24 md:space-y-28">
        {/* Experience & Education */}
        <div className="space-y-14">
          <FadeIn delay={0} y={40}>
            <h2
              className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(2.5rem, 9vw, 120px)' }}
            >
              Experience
            </h2>
          </FadeIn>

          <div className="divide-y divide-[rgba(12,12,12,0.15)] border-y border-[rgba(12,12,12,0.15)]">
            {EXPERIENCE.map((item, idx) => (
              <FadeIn key={item.role} delay={idx * 0.08} y={24}>
                <div className="py-8 sm:py-10 flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-10">
                  <div className="md:w-56 shrink-0">
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/55">
                      <Briefcase className="w-3.5 h-3.5 shrink-0" />
                      {item.period}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 space-y-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-[#0C0C0C] leading-tight">
                        {item.role}
                        {item.organization && (
                          <span className="text-[#0C0C0C]/55 font-normal">
                            {' '}
                            | {item.organization}
                          </span>
                        )}
                      </h3>
                    </div>
                    <ul className="space-y-2 text-[#0C0C0C]/70 text-sm sm:text-base font-light leading-relaxed list-disc pl-5">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    {item.certificateId && (
                      <button
                        type="button"
                        onClick={() => {
                          const cert = CERTIFICATES.find(
                            (c) => c.id === item.certificateId
                          );
                          if (cert) onOpenCertificate(cert);
                        }}
                        className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-widest text-[#0C0C0C] underline underline-offset-4 decoration-[#0C0C0C]/35 hover:decoration-[#0C0C0C] transition-colors"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Education Row */}
          <FadeIn delay={0.1} y={24}>
            <div className="rounded-3xl border border-[rgba(12,12,12,0.12)] bg-[#F7F8FA] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0C0C0C] text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest font-medium text-[#0C0C0C]/55">
                    Education · {EDUCATION.period}
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#0C0C0C] mt-0.5 leading-snug">
                    {EDUCATION.degree}
                  </h3>
                  <p className="text-sm text-[#0C0C0C]/65 font-light mt-0.5">
                    {EDUCATION.institution}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Credentials & Training (5 Certificates, newest-first, uniform landscape contain cards) */}
        <div className="space-y-12">
          <FadeIn delay={0} y={30}>
            <div className="text-center space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#0C0C0C]/50">
                Credentials &amp; Training
              </p>
              <h3
                className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2rem, 6.5vw, 72px)' }}
              >
                Certificates
              </h3>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATES.map((cert, idx) => (
              <FadeIn key={cert.id} delay={idx * 0.06} y={24}>
                <button
                  type="button"
                  onClick={() => onOpenCertificate(cert)}
                  className="group w-full h-full text-left flex flex-col rounded-3xl border border-[rgba(12,12,12,0.12)] bg-[#FAFAFC] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(12,12,12,0.3)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C0C0C]"
                >
                  {/* Uniform landscape frame with object-fit: contain */}
                  <div className="w-full aspect-[16/10] bg-[#EFEFF3] border-b border-[rgba(12,12,12,0.08)] p-3 flex items-center justify-center overflow-hidden">
                    <img
                      src={cert.previewImage ?? cert.url}
                      alt={cert.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Clean metadata without duplicate IDs or inconsistent corner badges */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-medium uppercase tracking-widest text-[#0C0C0C]/55">
                        {cert.metaLine}
                      </p>
                      <h4 className="text-base font-semibold text-[#0C0C0C] leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-[#0C0C0C]/65 font-light leading-relaxed line-clamp-2">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[rgba(12,12,12,0.08)]">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#0C0C0C]">
                        Preview
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#0C0C0C]/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Skills (Categorized pill tags, no fake percentage bars) */}
        <div className="space-y-10">
          <FadeIn delay={0} y={30}>
            <div className="text-center space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#0C0C0C]/50">
                Technical Toolkit
              </p>
              <h3
                className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2rem, 6.5vw, 72px)' }}
              >
                Skills
              </h3>
            </div>
          </FadeIn>

          <div className="divide-y divide-[rgba(12,12,12,0.12)] border-y border-[rgba(12,12,12,0.12)]">
            {SKILL_GROUPS.map((group, idx) => (
              <FadeIn key={group.category} delay={idx * 0.05} y={16}>
                <div className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                  <h4 className="sm:w-44 shrink-0 text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#0C0C0C]">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[rgba(12,12,12,0.14)] bg-[#F5F6F8] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#0C0C0C]/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
