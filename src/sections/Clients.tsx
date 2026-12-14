import { PROJECTS } from '../data/content';

// Each wordmark gets its own type treatment, like a row of client logos.
const STYLES = [
  'font-display text-2xl font-bold tracking-[-0.04em]',
  'font-sans text-lg font-semibold uppercase tracking-[0.18em]',
  'font-display text-2xl font-medium italic tracking-[-0.03em]',
  'font-sans text-xl font-semibold tracking-[-0.02em]',
];

export default function Clients() {
  const names = [...new Set(PROJECTS.filter((p) => !p.own).map((p) => p.client))];
  // Repeat enough times to fill wide screens, then duplicate for a seamless loop.
  const row = Array.from({ length: 3 }, () => names).flat();

  return (
    <div className="flex flex-col gap-5 px-2 py-8 sm:flex-row sm:items-center sm:gap-10">
      <p className="label shrink-0">Clients I&apos;ve built for</p>
      <div className="ticker-mask min-w-0 flex-1 overflow-hidden">
        <ul className="ticker-track flex w-max items-center gap-14 text-faint">
          {[...row, ...row].map((name, i) => (
            <li
              key={i}
              aria-hidden={i >= names.length}
              className={`whitespace-nowrap ${STYLES[i % names.length % STYLES.length]}`}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
