import { Braces, Check, PenTool, Smartphone } from 'lucide-react';
import { EDUCATION, SERVICES, STRENGTHS, TOOLS } from '../data/content';
import { SectionHeader } from '../components/ui';

const ICONS = { pen: PenTool, phone: Smartphone, braces: Braces };

export default function Services() {
  return (
    <section id="services" className="flex scroll-mt-4 flex-col gap-4">
      <SectionHeader
        title="Services"
        text="Three ways to work together, from a single landing page to a full product build."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          const dark = i === SERVICES.length - 1;
          return (
            <div
              key={s.title}
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
              className={`flex flex-col justify-between gap-10 rounded-card p-7 ${
                dark ? 'bg-ink' : 'bg-white'
              }`}
            >
              <div className="flex flex-col gap-10">
                <span
                  className={`grid h-12 w-12 place-items-center rounded-full ${
                    dark ? 'bg-white/10 text-white' : 'bg-soft'
                  }`}
                >
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <div className="flex flex-col gap-2">
                  <h3
                    className={`text-[26px] leading-[30px] tracking-[-0.03em] ${
                      dark ? 'text-white' : ''
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p className={`text-base leading-6 ${dark ? 'text-white/60' : 'text-muted'}`}>
                    {s.text}
                  </p>
                </div>
              </div>
              <ul
                className={`flex flex-col gap-3 border-t pt-5 ${
                  dark ? 'border-white/10' : 'border-soft'
                }`}
              >
                {s.includes.map((item) => (
                  <li
                    key={item}
                    className={`flex items-center gap-2.5 text-sm ${dark ? 'text-white' : ''}`}
                  >
                    <Check size={16} strokeWidth={1.8} className={dark ? 'text-white/60' : 'text-faint'} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Tools */}
      <div
        data-reveal
        className="card flex flex-col gap-5 px-7 py-6 sm:flex-row sm:items-start sm:gap-9 sm:px-8"
      >
        <p className="label shrink-0 sm:w-24 sm:pt-2">Tools & tech</p>
        <div className="flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <span key={t} className="chip text-ink">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Education + strengths */}
      <div className="grid gap-4 md:grid-cols-2">
        <div data-reveal className="card flex flex-col justify-between gap-8 px-7 py-8 sm:px-9">
          <div className="flex flex-col gap-8">
            <p className="label">Education</p>
            <div className="border-t border-soft pt-4">
              <p className="text-base leading-6">{EDUCATION.degree}</p>
              <p className="text-sm text-muted">{EDUCATION.note}</p>
            </div>
          </div>
          <p className="font-display text-[22px] leading-[1.25] tracking-[-0.02em] text-muted">
            {EDUCATION.text}
          </p>
        </div>
        <div
          data-reveal
          style={{ transitionDelay: '60ms' }}
          className="card flex flex-col gap-8 px-7 py-8 sm:px-9"
        >
          <p className="label">Strengths</p>
          <ul className="flex flex-col">
            {STRENGTHS.map((s) => (
              <li
                key={s.title}
                className="flex flex-col gap-0.5 border-t border-soft py-4 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="text-base leading-6">{s.title}</span>
                <span className="text-sm text-muted sm:text-right">{s.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
