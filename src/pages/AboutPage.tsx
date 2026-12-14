import { useCallback, useEffect, useMemo, useState } from 'react';
import { ABOUT, ABOUT_PAGE, CONTACT, PROFILE } from '../data/content';
import { Button } from '../components/ui';
import Lightbox from '../components/Lightbox';
import PageBar from '../components/PageBar';
import Footer from '../sections/Footer';

export default function AboutPage() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const gallery = useMemo(() => ABOUT_PAGE.photos.map((p) => p.src), []);
  const [lead, ...more] = ABOUT_PAGE.photos;

  useEffect(() => {
    document.title = `About — ${PROFILE.name}`;
  }, []);

  return (
    <>
      <main className="mx-auto flex max-w-page flex-col gap-4 px-4 pb-16 pt-4">
        <PageBar back="/#about" label="Back to home" />

        {/* Intro + lead photo */}
        <div className="grid gap-4 lg:grid-cols-5">
          <header
            data-reveal
            className="card flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-3"
          >
            <div className="flex items-center gap-3.5">
              <img
                src={PROFILE.portrait}
                alt=""
                className="h-14 w-14 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-xl leading-[25px] tracking-[-0.02em]">{PROFILE.name}</p>
                <p className="text-sm text-muted">{PROFILE.role}</p>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <h1 className="text-[44px] leading-[1.02] tracking-[-0.04em] sm:text-[64px]">
                Get to know me
              </h1>
              <p className="max-w-[560px] font-display text-[clamp(1.4rem,2.6vw,26px)] leading-[1.25] tracking-[-0.02em] text-muted">
                {ABOUT_PAGE.intro}
              </p>
            </div>
          </header>

          <button
            type="button"
            data-reveal
            style={{ transitionDelay: '60ms' }}
            onClick={() => setOpen(0)}
            aria-label={`Open photo: ${lead.alt}`}
            className="group relative min-h-[420px] overflow-hidden rounded-card bg-ink lg:col-span-2 lg:min-h-[560px]"
          >
            <img
              src={lead.thumb}
              alt={lead.alt}
              style={{ objectPosition: lead.focus }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </button>
        </div>

        {/* Story */}
        <article data-reveal className="card grid gap-10 p-7 sm:p-10 lg:grid-cols-5">
          <dl className="flex flex-col lg:col-span-2">
            {ABOUT.facts.map((f) => (
              <div key={f.label} className="border-t border-soft py-4 first:border-t-0 first:pt-0">
                <dt className="label">{f.label}</dt>
                <dd className="mt-1 text-base leading-6">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-10 lg:col-span-3">
            {ABOUT_PAGE.story.map((part) => (
              <section key={part.heading} className="flex flex-col gap-4">
                <h2 className="text-[26px] leading-[30px] tracking-[-0.03em]">{part.heading}</h2>
                {part.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="text-base leading-7 text-muted sm:text-[17px]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <p className="border-t border-soft pt-8 font-display text-[clamp(1.5rem,2.8vw,28px)] leading-[1.2] tracking-[-0.03em]">
              {ABOUT_PAGE.closing}
            </p>
          </div>
        </article>

        {/* More photos */}
        {more.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {more.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                data-reveal
                style={{ transitionDelay: `${(i % 2) * 70}ms` }}
                onClick={() => setOpen(i + 1)}
                aria-label={`Open photo: ${photo.alt}`}
                className="card group block overflow-hidden p-3"
              >
                <div className="overflow-hidden rounded-[22px]">
                  <img
                    src={photo.thumb}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Call to action */}
        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-6 rounded-card bg-ink p-7 sm:flex-row sm:items-center sm:p-10"
        >
          <p className="max-w-[560px] text-[clamp(1.6rem,3vw,32px)] leading-[1.15] tracking-[-0.03em] text-white">
            {CONTACT.heading}
          </p>
          <Button href="/#contact" variant="onDark">
            Start a project
          </Button>
        </div>

        <Footer />
      </main>

      <Lightbox images={open === null ? null : gallery} start={open ?? 0} onClose={close} />
    </>
  );
}
