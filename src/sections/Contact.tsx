import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { CONTACT, PROFILE, SOCIALS } from '../data/content';
import { Availability, Button } from '../components/ui';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Fields = { name: string; email: string; service: string; summary: string };
type Status = 'idle' | 'sending' | 'sent';

async function submitToGoogleForm(f: Fields) {
  const fd = new FormData();
  const e = CONTACT.googleFormEntries;
  fd.append(e.name, f.name);
  fd.append(e.email, f.email);
  fd.append(e.service, f.service);
  fd.append(e.summary, f.summary);
  // Google Forms doesn't send CORS headers, so the response is opaque; a
  // network failure still throws, which is what we check for.
  await fetch(CONTACT.googleFormAction, { method: 'POST', mode: 'no-cors', body: fd });
}

function calendlyUrl(name?: string, email?: string) {
  const url = new URL(CONTACT.calendly);
  if (name) url.searchParams.set('name', name);
  if (email) url.searchParams.set('email', email);
  return url.toString();
}

const inputClass =
  'w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-[15px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-white/40 focus:bg-white/[0.09]';

export default function Contact() {
  const [fields, setFields] = useState<Fields>({
    name: '',
    email: '',
    service: CONTACT.services[0],
    summary: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof Fields) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const f = { ...fields, name: fields.name.trim(), email: fields.email.trim(), summary: fields.summary.trim() };
    if (!f.name || !f.email || !f.summary) return setError('Please fill in every field.');
    if (!EMAIL_RE.test(f.email)) return setError('That email looks off. Mind checking it?');
    setError('');
    setStatus('sending');
    try {
      await submitToGoogleForm(f);
      setStatus('sent');
    } catch {
      setStatus('idle');
      setError("Couldn't send that. Check your connection, or book a call directly.");
    }
  };

  const firstName = fields.name.trim().split(' ')[0];

  return (
    <section id="contact" className="scroll-mt-4 pt-14 sm:pt-20">
      <div
        data-reveal
        className="grid gap-12 rounded-card bg-ink p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16"
      >
        {/* Invitation */}
        <div className="flex flex-col justify-between gap-12">
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={PROFILE.portrait}
                  alt=""
                  className="h-10 w-10 rounded-full object-cover object-top"
                />
                <p className="text-sm text-white/60">Let&apos;s talk about your project</p>
              </div>
              <Availability>{PROFILE.availability}</Availability>
            </div>
            <h2 className="text-[clamp(2.4rem,5.5vw,60px)] leading-[1.02] tracking-[-0.04em] text-white">
              {CONTACT.heading}
            </h2>
            <p className="max-w-[460px] text-lg leading-[27px] text-[#A3A29C]">{CONTACT.text}</p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-3">
              <Button href={calendlyUrl()} variant="onDark" external>
                Book a discovery call
              </Button>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-[24px] bg-white/[0.04] p-5 sm:p-7">
          {status === 'sent' ? (
            <div className="flex h-full flex-col items-start justify-center gap-5 py-6">
              <CheckCircle2 size={40} strokeWidth={1.5} className="text-leaf" />
              <h3 className="text-[28px] leading-[32px] tracking-[-0.03em] text-white">
                Got it{firstName ? `, ${firstName}` : ''}!
              </h3>
              <p className="text-base leading-6 text-white/60">
                Your project details are on their way. Pick a time for your discovery call and
                let&apos;s dig in.
              </p>
              <Button href={calendlyUrl(fields.name, fields.email)} variant="onDark" external>
                Choose a time
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
              <p className="font-display text-xl tracking-[-0.02em] text-white">Start a project</p>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/60">Name</span>
                <input
                  className={inputClass}
                  value={fields.name}
                  onChange={set('name')}
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/60">Email</span>
                <input
                  className={inputClass}
                  type="email"
                  value={fields.email}
                  onChange={set('email')}
                  autoComplete="email"
                  placeholder="you@email.com"
                />
              </label>
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium text-white/60">What are we building?</legend>
                <div className="flex flex-wrap gap-2">
                  {CONTACT.services.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFields((f) => ({ ...f, service: s }))}
                      aria-pressed={fields.service === s}
                      className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                        fields.service === s
                          ? 'bg-white text-ink'
                          : 'bg-white/[0.08] text-white/70 hover:bg-white/15'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-white/60">Project summary</span>
                <textarea
                  className={`${inputClass} min-h-[120px] resize-y`}
                  value={fields.summary}
                  onChange={set('summary')}
                  placeholder="What are you building, and what does success look like?"
                />
              </label>
              {error && <p className="text-sm text-[#FF8A80]">{error}</p>}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-1 inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-white px-[22px] text-[15px] font-medium text-ink transition-colors hover:bg-paper disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <>
                    Send project details <ArrowUpRight size={18} strokeWidth={1.6} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
