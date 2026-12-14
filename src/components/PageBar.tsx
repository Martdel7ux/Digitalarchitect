import { ArrowLeft, CalendarDays } from 'lucide-react';
import { CONTACT } from '../data/content';

/** Top bar for standalone pages: a way back plus "Book a call". */
export default function PageBar({ back, label }: { back: string; label: string }) {
  return (
    <nav className="flex items-center justify-between gap-3">
      <a
        href={back}
        className="inline-flex h-[46px] items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-soft"
      >
        <ArrowLeft size={16} strokeWidth={1.8} />
        {label}
      </a>
      <a
        href={CONTACT.calendly}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-[46px] items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-white transition-colors hover:bg-black"
      >
        <CalendarDays size={16} strokeWidth={1.8} />
        <span className="hidden sm:inline">Book a call</span>
        <span className="sm:hidden">Book</span>
      </a>
    </nav>
  );
}
