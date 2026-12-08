import { MapPin } from 'lucide-react';
import { HERO, PROFILE } from '../data/content';
import { Availability, Button } from '../components/ui';
import { ShippedBubble } from '../components/Shipped';

export default function Hero() {
  const words = HERO.headline.split(' ');

  return (
    <section id="home" className="grid scroll-mt-4 gap-4 lg:grid-cols-5">
      {/* Intro card */}
      <div className="card flex flex-col justify-between gap-12 p-6 sm:p-8 lg:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={PROFILE.portrait}
              alt=""
              className="h-14 w-14 rounded-full object-cover object-top"
            />
            <div>
              <h4 className="text-xl leading-[25px] tracking-[-0.02em]">{PROFILE.name}</h4>
              <p className="text-sm text-muted">{PROFILE.role}</p>
            </div>
          </div>
          <Availability>{PROFILE.availability}</Availability>
        </div>

        <div className="flex flex-col gap-6">
          <h1 className="text-[clamp(2.4rem,6vw,60px)] leading-[1.02] tracking-[-0.04em]">
            {words.map((w, i) => (
              <span
                key={i}
                data-reveal
                className="mr-[0.22em] inline-block last:mr-0"
                style={{ transitionDelay: `${120 + i * 45}ms` }}
              >
                {w}
              </span>
            ))}
          </h1>
          <p className="max-w-[540px] text-[17px] leading-[27px] tracking-[-0.012em] text-muted sm:text-lg">
            {HERO.intro}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#contact">Book a call</Button>
            <Button href="#work" variant="secondary">
              See the work
            </Button>
          </div>
        </div>
      </div>

      {/* Portrait card */}
      <div className="relative min-h-[440px] overflow-hidden rounded-card bg-ink lg:col-span-2">
        <img
          src={PROFILE.portrait}
          alt={`Portrait of ${PROFILE.name}`}
          className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
        />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-2 text-sm font-medium text-ink backdrop-blur-md">
          <MapPin size={15} strokeWidth={1.8} />
          {PROFILE.location}
        </span>
        <ShippedBubble className="absolute right-4 top-4" />
      </div>
    </section>
  );
}
