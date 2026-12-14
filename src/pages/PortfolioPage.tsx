import { useEffect } from 'react';
import { PROJECTS } from '../data/content';
import { ProjectList } from '../sections/Work';
import Footer from '../sections/Footer';
import PageBar from '../components/PageBar';

export default function PortfolioPage() {
  useEffect(() => {
    document.title = 'Portfolio — Dela';
  }, []);

  const types = [...new Set(PROJECTS.flatMap((p) => p.tags))];

  return (
    <main className="mx-auto flex max-w-page flex-col gap-4 px-4 pb-16 pt-4">
      <PageBar back="/#work" label="Back to home" />

      {/* Intro */}
      <header data-reveal className="card flex flex-col gap-8 p-7 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-[620px] flex-col gap-5">
          <span className="w-fit rounded-full bg-soft px-3 py-1 text-xs font-medium text-muted">
            {PROJECTS.length} projects
          </span>
          <h1 className="text-[44px] leading-[1.02] tracking-[-0.04em] sm:text-[64px]">Portfolio</h1>
          <p className="text-base leading-7 text-muted sm:text-lg">
            Web apps, marketing sites, online stores and a mobile app of my own. Every project here
            was designed and built end to end.
          </p>
        </div>
        <ul className="flex max-w-[420px] flex-wrap gap-2 lg:justify-end">
          {types.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </header>

      <ProjectList projects={PROJECTS} />

      <Footer />
    </main>
  );
}
