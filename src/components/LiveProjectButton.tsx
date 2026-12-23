import { ArrowUpRight } from 'lucide-react';
import Magnet from './Magnet';

interface LiveProjectButtonProps {
  href: string;
  label?: string;
  className?: string;
}

export default function LiveProjectButton({
  href,
  label = 'Live Project',
  className = '',
}: LiveProjectButtonProps) {
  return (
    <Magnet strength={7}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#D7E2EA] px-5 py-2.5 sm:px-6 sm:py-2.5 text-[#D7E2EA] font-medium uppercase tracking-widest text-[11px] sm:text-xs whitespace-nowrap transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] ${className}`}
      >
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </Magnet>
  );
}
