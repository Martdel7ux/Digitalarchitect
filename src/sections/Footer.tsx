import { openShipped, SHIPPED } from '../components/Shipped';

const LINKS = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-3 px-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Dela · The Digital Architect</p>
      <ul className="flex flex-wrap gap-5">
        <li>
          <button type="button" onClick={openShipped} className="transition-colors hover:text-ink">
            {SHIPPED.title}
          </button>
        </li>
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
