import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { CV_FILE_NAME, CV_URL, PROFILE } from '../data/portfolioData';

interface ContactFooterSectionProps {
  onOpenCv: () => void;
}

export default function ContactFooterSection({
  onOpenCv,
}: ContactFooterSectionProps) {
  const [copied, setCopied] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!ok) throw new Error('execCommand copy failed');
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: if clipboard API is completely blocked, try legacy copy once more
      try {
        const textarea = document.createElement('textarea');
        textarea.value = PROFILE.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(ok);
        if (ok) window.setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-30 -mt-10 sm:-mt-12 md:-mt-14 bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 md:pt-32 pb-10"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <div className="text-center space-y-4 mb-14 sm:mb-20">
            <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D7E2EA]/60 font-medium">
              Let&rsquo;s build
            </p>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 13vw, 160px)' }}
            >
              Contact
            </h2>
            <p className="text-[#D7E2EA]/70 font-light text-sm sm:text-base max-w-lg mx-auto leading-relaxed pt-2">
              Open to Frontend Developer roles, internships, and bilingual web projects. Reach out directly or grab a copy of my CV.
            </p>
          </div>
        </FadeIn>

        {/* Primary Email & CV Card */}
        <FadeIn delay={0.1} y={24}>
          <div className="rounded-[32px] border border-[#D7E2EA]/18 bg-white/[0.03] p-6 sm:p-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#D7E2EA]/12">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/55 mb-2">
                  Email Address
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-lg sm:text-2xl md:text-3xl font-semibold text-white hover:text-[#D7E2EA] transition-colors break-all inline-flex items-center gap-2.5"
                >
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#D7E2EA]/70" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA]/40 px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] transition-colors shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#D7E2EA]/12 bg-white/[0.02] px-5 py-4 hover:border-[#D7E2EA]/35 hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="w-4 h-4 text-[#D7E2EA]/75 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      in/radwasengr
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/50 group-hover:text-white transition-colors shrink-0" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#D7E2EA]/12 bg-white/[0.02] px-5 py-4 hover:border-[#D7E2EA]/35 hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Github className="w-4 h-4 text-[#D7E2EA]/75 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      @RadwaSengr
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/50 group-hover:text-white transition-colors shrink-0" />
              </a>

              <a
                href={PROFILE.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#D7E2EA]/12 bg-white/[0.02] px-5 py-4 hover:border-[#D7E2EA]/35 hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Globe className="w-4 h-4 text-[#D7E2EA]/75 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
                      Live Site
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      radwa-sengr.vercel.app
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/50 group-hover:text-white transition-colors shrink-0" />
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-[#D7E2EA]/12 bg-white/[0.02] px-5 py-4">
                <MapPin className="w-4 h-4 text-[#D7E2EA]/75 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              {showPhone ? (
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#D7E2EA]/25 bg-white/[0.04] px-5 py-4 hover:border-[#D7E2EA]/50 hover:bg-white/[0.07] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone className="w-4 h-4 text-[#D7E2EA]/85 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/55">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-white truncate">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#D7E2EA]/50 group-hover:text-white transition-colors shrink-0" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowPhone(true)}
                  className="text-left flex items-center justify-between rounded-2xl border border-[#D7E2EA]/12 bg-white/[0.02] px-5 py-4 hover:border-[#D7E2EA]/35 hover:bg-white/[0.05] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Phone className="w-4 h-4 text-[#D7E2EA]/75 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-widest text-[#D7E2EA]/50">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-white truncate">
                        Click to reveal
                      </p>
                    </div>
                  </div>
                </button>
              )}
            </div>

            {/* CV Action Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors"
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>View CV</span>
              </button>

              <a
                href={CV_URL}
                download={CV_FILE_NAME}
                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02]"
                style={{
                  background:
                    'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                  boxShadow:
                    '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                  outline: '2px solid #FFFFFF',
                  outlineOffset: '-3px',
                }}
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-6 border-t border-[#D7E2EA]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D7E2EA]/50">
          <p>&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p className="uppercase tracking-widest">
            Frontend Developer · React · Next.js · TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
