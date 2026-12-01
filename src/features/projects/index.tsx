import { ArrowRight, Building2, ChevronDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Seo } from "@/components/Seo";
import { Screen } from "@/components/ui/Screen";
import { sanityClient } from "@/lib/sanity/client";
import { allProjectsQuery, type SanityProjectCard } from "@/lib/sanity/queries/projects.queries";
import { mergeProjects, type ProjectCard, type ProjectDiscipline } from "./approved-projects";

const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0075c9]";
const disciplines: ProjectDiscipline[] = ["Integrated MEP", "Fire protection", "Automation & BMS", "Security & ELV", "Water Infrastructure", "Other projects"];

function ProjectPhotograph({ src, alt, position, fit = "cover" }: { src: string; alt: string; position?: string; fit?: ProjectCard["imageFit"] }) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className="aspect-[16/10] overflow-hidden bg-slate-100">
      <img src={src} alt={alt} style={{ objectPosition: position }} className={fit === "contain" ? "h-full w-full object-contain" : "h-full w-full object-cover"} loading="lazy" onError={() => setFailed(true)} />
    </div>
  );
}

function PortfolioCard({ project }: { project: ProjectCard }) {
  return (
    <article id={project.key} className="flex scroll-mt-36 flex-col border border-slate-200 bg-white">
      {project.image ? (
        <ProjectPhotograph key={project.image} src={project.image} alt={project.imageAlt || project.title} position={project.imagePosition} fit={project.imageFit} />
      ) : (
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#f6f8fa] px-6 py-5 text-[#0075c9]">
          <span className="text-[10px] font-semibold uppercase tracking-[0.17em]">Project experience</span>
          <Building2 size={20} strokeWidth={1.5} aria-hidden="true" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0075c9]">{project.discipline}</p>
          {project.status === "ongoing" ? <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-900">Ongoing</span> : null}
        </div>
        <h2 className="mt-3 font-heading text-xl font-medium leading-snug tracking-tight text-[#071b36] sm:text-2xl">{project.title}</h2>
        {project.location ? <p className="mt-2 text-xs font-medium text-slate-500">{project.location}</p> : null}
        <p className="mb-6 mt-5 flex-1 text-[13px] leading-7 text-slate-600">{project.description}</p>
        {project.photos?.length ? (
          <details className="group mb-5 border-y border-slate-200">
            <summary className={"flex min-h-11 cursor-pointer list-none items-center gap-2 py-2 text-xs font-semibold text-[#071b36] hover:text-[#0075c9] [&::-webkit-details-marker]:hidden " + focusClass}>
              View more photos ({project.photos.length})
              <ChevronDown size={15} className="transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
            </summary>
            <div className="space-y-4 pb-4">
              {project.photos.map((photo) => (
                <figure key={photo.src} className="overflow-hidden bg-slate-50">
                  <img src={photo.src} alt={photo.alt} className="mx-auto h-52 w-full object-contain" loading="lazy" decoding="async" />
                  <figcaption className="px-3 py-2 text-xs leading-relaxed text-slate-600">{photo.alt}</figcaption>
                </figure>
              ))}
            </div>
          </details>
        ) : null}
        <Link
          to="/request-quote"
          search={{ type: "services" }}
          className={"inline-flex w-fit items-center gap-3 border-b border-[#071b36]/25 pb-1.5 text-xs font-semibold text-[#071b36] transition-colors hover:border-[#0075c9] hover:text-[#0075c9] " + focusClass}
        >
          Discuss your project <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function ProjectsScreen() {
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["sanity", "projects", "all"],
    queryFn: () => sanityClient.fetch<SanityProjectCard[]>(allProjectsQuery),
    staleTime: 5 * 60 * 1000,
  });
  const [filter, setFilter] = useState<ProjectDiscipline | "All projects">("All projects");
  const projects = useMemo(() => mergeProjects(data), [data]);
  const availableDisciplines = disciplines.filter((discipline) => projects.some((project) => project.discipline === discipline));
  const displayed = filter === "All projects" ? projects : projects.filter((project) => project.discipline === filter);

  return (
    <Screen>
      <Seo
        title="Project experience"
        description="Explore AMASPACE project experience in MEP, fire protection, security, Siemens building management and industrial automation in Nigeria and Ghana."
      />
      <section className="border-b border-slate-200 bg-white py-14 sm:py-20 lg:py-24">
        <div className="container-site">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0075c9]">Our project experience</p>
          <div className="mt-5 grid gap-7 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
            <h1 className="max-w-2xl font-heading text-4xl font-medium leading-[1.12] tracking-[-0.035em] text-[#071b36] sm:text-5xl lg:text-6xl">
              Engineering<br />in practice.
            </h1>
            <p className="max-w-xl text-base leading-8 text-slate-600">
              Explore our work in commercial buildings, industrial facilities, control rooms and retail environments — from integrated MEP to specialist fire protection and automation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-14">
        <div className="container-site">
          <div aria-label="Filter projects by engineering discipline" className="mb-9 flex flex-wrap gap-x-6 gap-y-3 border-b border-slate-200 pb-5" role="group">
            {(["All projects", ...availableDisciplines] as const).map((discipline) => (
              <button
                key={discipline}
                type="button"
                aria-pressed={filter === discipline}
                onClick={() => setFilter(discipline)}
                className={"border-b-2 py-2 text-xs font-semibold transition-colors " + focusClass + " " + (filter === discipline ? "border-[#0075c9] text-[#0075c9]" : "border-transparent text-slate-600 hover:text-[#071b36]")}
              >
                {discipline}
              </button>
            ))}
          </div>

          {isError ? (
            <div className="mb-8 flex flex-wrap items-center gap-3 border-l-2 border-slate-300 bg-slate-50 px-5 py-4 text-xs leading-6 text-slate-600" role="status">
              <span>Additional project listings are temporarily unavailable. You can still explore our selected portfolio below.</span>
              <button type="button" disabled={isFetching} onClick={() => void refetch()} className={"font-semibold text-[#0075c9] underline underline-offset-4 disabled:opacity-50 " + focusClass}>
                {isFetching ? "Refreshing…" : "Refresh listings"}
              </button>
            </div>
          ) : null}

          <p className="sr-only" role="status" aria-live="polite">{displayed.length} projects shown for {filter.toLowerCase()}.</p>
          <div className="grid items-stretch gap-7 md:grid-cols-2 xl:grid-cols-3">
            {displayed.map((project) => <PortfolioCard key={project.key} project={project} />)}
          </div>
        </div>
      </section>
    </Screen>
  );
}
