import { useEffect, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

/* ------------------------------- Buttons ------------------------------- */

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'onDark' | 'ghostDark';
  external?: boolean;
  className?: string;
};

const VARIANTS = {
  primary: 'bg-ink text-white hover:bg-black',
  secondary: 'bg-soft text-ink hover:bg-[#EAE9E4]',
  onDark: 'bg-white text-ink hover:bg-paper',
  ghostDark: 'bg-white/10 text-white hover:bg-white/15',
};

export function Button({
  href,
  children,
  variant = 'primary',
  external,
  className = '',
}: ButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex h-[46px] items-center justify-center gap-2 rounded-full px-[22px] text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 ${VARIANTS[variant]} ${className}`}
    >
      {children}
      <ArrowUpRight
        size={18}
        strokeWidth={1.6}
        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

/* ---------------------------- Availability ----------------------------- */

export function Availability({ children, small }: { children: ReactNode; small?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full bg-mint font-medium text-forest ${
        small ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-sm'
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
      </span>
      {children}
    </span>
  );
}

/* --------------------------- Section header ---------------------------- */

export function SectionHeader({
  title,
  text,
  action,
}: {
  title: string;
  text?: string;
  action?: ReactNode;
}) {
  const words = title.split(' ');
  return (
    <div className="flex flex-col gap-4 px-2 pb-2 pt-14 sm:flex-row sm:items-end sm:justify-between sm:gap-10 sm:pt-20">
      <h2 className="section-title">
        {words.map((w, i) => (
          <span
            key={i}
            data-reveal
            className="mr-[0.25em] inline-block last:mr-0"
            style={{ transitionDelay: `${i * 55}ms` }}
          >
            {w}
          </span>
        ))}
      </h2>
      {text && (
        <p className="max-w-[420px] text-base leading-6 tracking-[-0.008em] text-muted sm:text-right">
          {text}
        </p>
      )}
      {action}
    </div>
  );
}

/* ---------------------------- Reveal watcher --------------------------- */

/** Marks every [data-reveal] element with data-in the first time it's on screen. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not([data-in])');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-in', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-in', '');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
