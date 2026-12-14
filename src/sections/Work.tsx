import { useCallback, useState } from "react";
import { ArrowUpRight, Github, Images } from "lucide-react";
import { PROJECTS, type Project } from "../data/content";
import { SectionHeader } from "../components/ui";
import Lightbox from "../components/Lightbox";

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <span key={t} className="chip">
          {t}
        </span>
      ))}
    </div>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-2">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} code on GitHub`}
          className="grid h-10 w-10 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-ink hover:text-white"
        >
          <Github size={17} strokeWidth={1.7} />
        </a>
      )}
      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit the ${project.name} live site`}
          className="grid h-10 w-10 place-items-center rounded-full bg-soft text-ink transition-colors hover:bg-ink hover:text-white"
        >
          <ArrowUpRight size={18} strokeWidth={1.7} />
        </a>
      )}
    </div>
  );
}

function Cover({
  project,
  aspect,
  onOpen,
}: {
  project: Project;
  aspect: string;
  onOpen: () => void;
}) {
  const extra = project.images.length - 1;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${project.name} images`}
      className={`group/cover relative flex w-full items-center justify-center overflow-hidden rounded-[22px] bg-soft ${project.fullBleed ? "" : project.cutout ? "p-2" : "p-4 sm:p-6"} ${aspect}`}
    >
      <img
        src={project.images[0]}
        alt={project.name}
        loading="lazy"
        draggable={false}
        className={`transition-transform ${
          project.fullBleed
            ? "absolute inset-0 h-full w-full object-cover"
            : project.cutout
              ? "max-h-full max-w-full object-contain"
              : "max-h-full max-w-full rounded-xl object-contain shadow-[0_12px_32px_-12px_rgba(20,20,19,0.25)]"
        } duration-500 ease-out group-hover/cover:scale-[1.02]`}
      />
      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-ink opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/cover:opacity-100 group-focus-visible/cover:opacity-100">
        <Images size={14} strokeWidth={1.8} />
        {extra > 0 ? `View ${extra + 1} images` : "View image"}
      </span>
    </button>
  );
}

/** The first project as a wide featured card, the rest in a grid below. */
export function ProjectList({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const [featured, ...rest] = projects;

  return (
    <>
      {/* Featured */}
      <article data-reveal className="card flex flex-col gap-3 p-3">
        <Cover
          project={featured}
          aspect="aspect-[4/3] sm:aspect-[2/1]"
          onOpen={() => setOpen(featured)}
        />
        <div className="flex flex-col gap-5 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
          <div className="max-w-[560px]">
            <div className="flex items-baseline gap-3">
              <h3 className="text-[26px] leading-[30px] tracking-[-0.03em]">
                {featured.name}
              </h3>
              <span className="text-sm font-medium text-faint">
                {featured.year}
              </span>
            </div>
            <p className="mt-2 text-base leading-6 text-muted">
              {featured.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <Tags tags={featured.tags} />
            <Links project={featured} />
          </div>
        </div>
      </article>

      {/* Grid */}
      {/* 3 columns when the cards fill whole rows of 3, otherwise 2 */}
      <div
        className={`grid gap-4 sm:grid-cols-2 ${rest.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}
      >
        {rest.map((p, i) => {
          // In the 2-column layout, an odd card out at the end spans the full row.
          const wide =
            rest.length % 3 !== 0 &&
            rest.length % 2 === 1 &&
            i === rest.length - 1;
          return (
            <article
              key={p.slug}
              data-reveal
              style={{ transitionDelay: `${i * 70}ms` }}
              className={`card flex flex-col gap-3 p-3 ${wide ? "sm:col-span-2" : ""}`}
            >
              <Cover
                project={p}
                aspect={wide ? "aspect-[4/3] sm:aspect-[2/1]" : "aspect-[4/3]"}
                onOpen={() => setOpen(p)}
              />
              <div className="flex flex-1 flex-col gap-4 p-3 sm:p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-[26px] leading-[30px] tracking-[-0.03em]">
                      {p.name}
                    </h3>
                    <span className="text-sm font-medium text-faint">
                      {p.year}
                    </span>
                  </div>
                  <Links project={p} />
                </div>
                <p className="text-base leading-6 text-muted">
                  {p.description}
                </p>
                <div className="mt-auto">
                  <Tags tags={p.tags} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Lightbox
        images={open?.images ?? null}
        title={open?.name}
        onClose={close}
      />
    </>
  );
}

/** Home page preview: the first few projects and a link to the full portfolio. */
export default function Work({ limit = 3 }: { limit?: number }) {
  return (
    <section id="work" className="flex scroll-mt-4 flex-col gap-4">
      <SectionHeader
        title="Selected work"
        text="Recent projects across web apps, marketing sites and e-commerce. I designed and built every one of them."
      />
      <ProjectList projects={PROJECTS.slice(0, limit)} />
      {PROJECTS.length > limit && (
        <div data-reveal className="flex justify-center pt-4">
          <a
            href="/portfolio"
            className="group inline-flex h-[52px] items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-[15px] font-medium text-white transition-colors hover:bg-black"
          >
            View more
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs tabular-nums transition-colors group-hover:bg-white/20">
              +{PROJECTS.length - limit}
            </span>
          </a>
        </div>
      )}
    </section>
  );
}
