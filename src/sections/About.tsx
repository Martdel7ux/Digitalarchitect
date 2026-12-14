import { GitMerge, MessageCircle, Quote, Rocket } from 'lucide-react';
import { ABOUT, PRINCIPLES } from '../data/content';
import { Button, SectionHeader } from '../components/ui';

const ICONS = { merge: GitMerge, rocket: Rocket, chat: MessageCircle };

export default function About() {
  return (
    <section id="about" className="flex scroll-mt-4 flex-col gap-4">
      <SectionHeader title="About" text={ABOUT.lede} />

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Story */}
        <div data-reveal className="card flex flex-col justify-between gap-10 p-7 sm:p-9 lg:col-span-3">
          <div className="flex flex-col gap-6">
            <p className="font-display text-[clamp(1.6rem,3vw,30px)] leading-[1.22] tracking-[-0.03em]">
              {ABOUT.statement}
              <span className="text-faint">{ABOUT.statementMuted}</span>
            </p>
            <div className="flex flex-col gap-4">
              {ABOUT.paragraphs.map((p) => (
                <p key={p.slice(0, 20)} className="text-base leading-6 text-muted">
                  {p}
                </p>
              ))}
            </div>
            <Button href="/about" className="w-fit">
              Get to know me
            </Button>
          </div>
          <dl className="grid gap-5 border-t border-soft pt-6 sm:grid-cols-3">
            {ABOUT.facts.map((f) => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd className="mt-1 text-base leading-6">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Quote */}
        <div
          data-reveal
          style={{ transitionDelay: '60ms' }}
          className="flex flex-col justify-between gap-10 rounded-card bg-ink p-7 sm:p-9 lg:col-span-2"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white">
            <Quote size={20} strokeWidth={1.6} />
          </span>
          <div className="flex flex-col gap-4">
            <p className="font-display text-[clamp(1.6rem,3vw,30px)] leading-[1.15] tracking-[-0.03em] text-white">
              {ABOUT.quote}
            </p>
            <p className="text-base leading-6 text-white/60">{ABOUT.quoteNote}</p>
          </div>
        </div>
      </div>

      {/* Principles */}
      <div className="grid gap-4 md:grid-cols-3">
        {PRINCIPLES.map((p, i) => {
          const Icon = ICONS[p.icon];
          return (
            <div
              key={p.title}
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
              className="card flex flex-col gap-10 p-7"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-soft">
                <Icon size={20} strokeWidth={1.6} />
              </span>
              <div className="flex flex-col gap-2">
                <h4 className="text-xl leading-[25px] tracking-[-0.02em]">{p.title}</h4>
                <p className="text-base leading-6 text-muted">{p.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
