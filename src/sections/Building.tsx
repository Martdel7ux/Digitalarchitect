import { ArrowUpRight, Images } from 'lucide-react';
import { BUILDS } from '../data/content';
import { SectionHeader } from '../components/ui';

export default function Building() {
  return (
    <section id="building" className="flex scroll-mt-4 flex-col gap-4">
      <SectionHeader
        title="Building stuff"
        text="Products I've launched and things I've organised outside client work."
      />

      {BUILDS.map((b) => (
        <a
          key={b.slug}
          href={`/building/${b.slug}`}
          data-reveal
          className="card group grid gap-3 p-3 lg:grid-cols-5"
        >
          <div className="relative aspect-[3/2] overflow-hidden rounded-[22px] bg-soft lg:col-span-3 lg:aspect-auto lg:min-h-[400px]">
            <img
              src={b.photos[0].thumb}
              alt={b.photos[0].alt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-ink backdrop-blur-md">
              <Images size={14} strokeWidth={1.8} />
              {b.photos.length} photos
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-[22px] bg-ink p-6 text-white sm:p-8 lg:col-span-2">
            <div className="flex flex-col gap-4">
              <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                {b.kicker}
              </span>
              <h3 className="text-[30px] leading-[34px] tracking-[-0.03em] text-white">{b.title}</h3>
              <p className="text-base leading-6 text-white/60">{b.summary}</p>
            </div>
            <span className="inline-flex h-[46px] w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-ink transition-colors group-hover:bg-paper">
              See the event
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </span>
          </div>
        </a>
      ))}
    </section>
  );
}
