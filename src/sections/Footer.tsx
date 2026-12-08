const LINKS = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-3 px-2 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Dela · The Digital Architect</p>
      <ul className="flex gap-5">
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
