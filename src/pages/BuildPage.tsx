import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CalendarDays } from 'lucide-react';
import { CONTACT, type Build } from '../data/content';
import Lightbox from '../components/Lightbox';
import Footer from '../sections/Footer';

export default function BuildPage({ build }: { build: Build }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const [cover, ...rest] = build.photos;
  const gallery = useMemo(() => build.photos.map((p) => p.src), [build.photos]);

  useEffect(() => {
    document.title = `${build.title} — Dela`;
  }, [build.title]);

  return (
    <>
      <main className="mx-auto flex max-w-page flex-col gap-4 px-4 pb-16 pt-4">
        {/* Top bar */}
        <nav className="flex items-center justify-between gap-3">
          <a
            href="/#building"
            className="inline-flex h-[46px] items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors hover:bg-soft"
          >
            <ArrowLeft size={16} strokeWidth={1.8} />
            Back to portfolio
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

        {/* Intro */}
        <header data-reveal className="card grid gap-10 p-7 sm:p-10 lg:grid-cols-5">
          <div className="flex flex-col gap-5 lg:col-span-3">
            <span className="w-fit rounded-full bg-soft px-3 py-1 text-xs font-medium text-muted">
              Building stuff · {build.kicker}
            </span>
            <h1 className="text-[44px] leading-[1.02] tracking-[-0.04em] sm:text-[64px]">{build.title}</h1>
            {build.paragraphs.map((p) => (
              <p key={p} className="max-w-[560px] text-base leading-7 text-muted">
                {p}
              </p>
            ))}
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-2">
            <dl className="flex flex-col">
              {build.facts.map((f) => (
                <div
                  key={f.label}
                  className="flex items-baseline justify-between gap-6 border-t border-soft py-4"
                >
                  <dt className="label">{f.label}</dt>
                  <dd className="text-right text-base">{f.value}</dd>
                </div>
              ))}
            </dl>
            {build.link && (
              <a
                href={build.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[46px] w-fit items-center gap-2 rounded-full bg-soft px-5 text-sm font-medium text-ink transition-colors hover:bg-[#EAE9E4]"
              >
                {build.link.label}
                <ArrowUpRight size={16} strokeWidth={1.8} />
              </a>
            )}
          </div>
        </header>

        {/* Photos */}
        <button
          type="button"
          data-reveal
          onClick={() => setOpen(0)}
          aria-label={`Open photo: ${cover.alt}`}
          className="card block overflow-hidden p-3"
        >
          <img
            src={cover.src}
            alt={cover.alt}
            className="aspect-[3/2] w-full rounded-[22px] object-cover"
          />
        </button>

        <div className="grid gap-4 sm:grid-cols-2">
          {rest.map((photo, i) => {
            // An odd photo out at the end spans the full row instead of sitting alone.
            const wide = rest.length % 2 === 1 && i === rest.length - 1;
            return (
            <button
              key={photo.src}
              type="button"
              data-reveal
              style={{ transitionDelay: `${(i % 2) * 70}ms` }}
              onClick={() => setOpen(i + 1)}
              aria-label={`Open photo: ${photo.alt}`}
              className={`card group block overflow-hidden p-3 ${wide ? 'sm:col-span-2' : ''}`}
            >
              <div className="overflow-hidden rounded-[22px]">
                <img
                  src={wide ? photo.src : photo.thumb}
                  alt={photo.alt}
                  loading="lazy"
                  className={`w-full object-cover ${wide ? 'aspect-[3/2] sm:aspect-[2/1]' : 'aspect-[3/2]'} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />
              </div>
            </button>
            );
          })}
        </div>

        <Footer />
      </main>

      <Lightbox
        images={open === null ? null : gallery}
        start={open ?? 0}
        title={build.title}
        onClose={close}
      />
    </>
  );
}
