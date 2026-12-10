import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/content";
import { SectionHeader } from "../components/ui";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  // One quote spans the row; two or more sit side by side.
  const cols =
    TESTIMONIALS.length === 1
      ? ""
      : TESTIMONIALS.length % 3 === 0
        ? "lg:grid-cols-3"
        : "md:grid-cols-2";

  return (
    <section id="testimonials" className="flex scroll-mt-4 flex-col gap-4">
      <SectionHeader
        title="Kind words"
        text="What clients say about working together."
      />

      <div className={`grid gap-4 ${cols}`}>
        {TESTIMONIALS.map((t, i) => {
          const dark = i === 0;
          return (
            <figure
              key={t.name + i}
              data-reveal
              style={{ transitionDelay: `${(i % 3) * 70}ms` }}
              className={`flex flex-col justify-between gap-10 rounded-card p-7 sm:p-9 ${
                dark ? "bg-ink text-white" : "bg-white"
              }`}
            >
              <div className="flex flex-col gap-6">
                <Quote
                  size={28}
                  strokeWidth={1.6}
                  className={dark ? "text-white/40" : "text-faint"}
                />
                <blockquote
                  className={`font-display text-[22px] leading-[1.3] tracking-[-0.02em] ${
                    dark ? "text-white" : "text-ink"
                  }`}
                >
                  “{t.quote}”
                </blockquote>
              </div>
              <figcaption className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {t.photo ? (
                    <img
                      src={t.photo}
                      alt=""
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full text-sm font-medium ${
                        dark ? "bg-white/10 text-white" : "bg-soft text-ink"
                      }`}
                    >
                      {initials(t.name)}
                    </span>
                  )}
                  <div>
                    <p
                      className={`text-base leading-5 ${dark ? "text-white" : ""}`}
                    >
                      {t.name}
                    </p>
                    <p
                      className={`text-sm ${dark ? "text-white/50" : "text-muted"}`}
                    >
                      {t.role}
                    </p>
                  </div>
                </div>
                {t.project && (
                  <span
                    className={`hidden rounded-full px-3 py-1 text-xs font-medium sm:inline ${
                      dark ? "bg-white/10 text-white/70" : "bg-soft text-muted"
                    }`}
                  >
                    {t.project}
                  </span>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
