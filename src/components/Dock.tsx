import { useEffect, useState } from 'react';
import { BookOpen, Briefcase, CalendarDays, Home, Layers, Mail, User } from 'lucide-react';
import { CONTACT } from '../data/content';

const ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'work', label: 'Work', Icon: Briefcase },
  { id: 'about', label: 'About', Icon: User },
  { id: 'services', label: 'Services', Icon: Layers },
  { id: 'writing', label: 'Writing', Icon: BookOpen },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

/** Floating bottom navigation. Highlights the section currently on screen. */
export default function Dock() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const sections = ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => !!el
    );
    // A section is "active" when it crosses the middle of the viewport.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 sm:bottom-6">
      <nav
        aria-label="Sections"
        className="pointer-events-auto flex items-center gap-1 rounded-[20px] sm:gap-1.5 sm:rounded-[22px] bg-ink/90 p-2 shadow-[0_18px_44px_-12px_rgba(0,0,0,0.34),0_2px_6px_rgba(0,0,0,0.08)] backdrop-blur-md"
      >
        {ITEMS.map(({ id, label, Icon }) => {
          const on = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={label}
              aria-current={on ? 'true' : undefined}
              title={label}
              className={`grid h-9 w-9 place-items-center rounded-[12px] transition-colors duration-200 sm:h-11 sm:w-11 sm:rounded-[14px] ${
                on ? 'bg-white text-ink' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <Icon size={19} strokeWidth={1.6} />
            </a>
          );
        })}
        <span className="mx-0.5 h-6 w-px bg-white/15" aria-hidden />
        <a
          href={CONTACT.calendly}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a call"
          title="Book a call"
          className="flex h-9 items-center gap-2 rounded-[12px] bg-white/10 px-2 sm:rounded-[14px] text-sm font-medium text-white transition-colors hover:bg-white/20 sm:h-11 sm:px-3.5 sm:rounded-[14px]"
        >
          <CalendarDays size={19} strokeWidth={1.6} />
          <span className="hidden sm:inline">Book a call</span>
        </a>
      </nav>
    </div>
  );
}
