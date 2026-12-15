import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { HeroSignature } from "@/components/HeroSignature";
import { AnimatedEllipsis } from "@/components/AnimatedEllipsis";
import { CopyEmail, ThemeToggle } from "@/components/portfolio-controls";
import { PortfolioEntrance, SpotlightCard } from "@/components/portfolio-motion";
import { TraceReplayPreview } from "@/components/TraceReplayPreview";
import { portfolioData as data, type LedgerEntry, type Project } from "@/data/portfolio";

const navigation = [
  ["#projects", "projects"],
  ["#skills", "skills"],
  ["#experience", "experience"],
  ["#contact", "contact"],
] as const;

function TextLink({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return (
    <a
      className="group inline-flex min-h-8 items-center gap-1 font-mono text-xs text-secondary underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground hover:underline sm:text-sm"
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function SectionHeading({ id, number, children }: { id: string; number: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-5 flex items-center gap-2 font-mono text-sm font-medium uppercase tracking-wide text-foreground">
      <span aria-hidden="true" className="text-muted">{number} /</span>
      {children}
    </h2>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li id={project.id} data-project-reveal>
      <SpotlightCard>
        <header className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg leading-tight font-semibold tracking-tight sm:text-xl">{project.title}</h3>
          <time dateTime={String(project.year)} className="shrink-0 font-mono text-xs tabular-nums text-metadata">{project.year}</time>
        </header>
        <p className="mt-2 grow text-base leading-relaxed text-secondary">{project.summary}</p>
        {project.id === "tracefork" && <TraceReplayPreview />}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} technology stack`}>
            {project.stack.map((item) => (
              <li key={item} className="rounded-sm border border-tag-line bg-tag-bg px-2 py-0.5 font-mono text-xs text-secondary">
                {item}
              </li>
            ))}
          </ul>
          {project.status && <span className="font-mono text-xs text-metadata">{project.status}</span>}
          {(project.source || project.live) && (
            <div className="flex flex-wrap items-center gap-x-4">
              {project.source && <TextLink href={project.source} label={`${project.title} source code`}>Source</TextLink>}
              {project.live && <TextLink href={project.live} label={`${project.title} live demo`}>Live</TextLink>}
            </div>
          )}
        </div>
      </SpotlightCard>
    </li>
  );
}

function ExperienceRow({ entry }: { entry: LedgerEntry }) {
  return (
    <li className="py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-medium tracking-tight">{entry.title}</h3>
        <time dateTime={entry.dateTime} className="font-mono text-xs tabular-nums text-metadata">{entry.dateLabel}</time>
      </div>
      <p className="mt-1 font-mono text-xs text-secondary sm:text-sm">{entry.organization}</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-relaxed text-secondary marker:text-secondary">
        {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
    </li>
  );
}

export default function PortfolioPage() {
  const { contact } = data;
  return (
    <>
      <AmbientBackground />
      <PortfolioEntrance>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:z-10 focus:bg-canvas focus:p-2">Skip to content</a>
        <header className="sticky top-0 z-20 border-b border-line bg-canvas/90 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1008px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-6 py-3 sm:grid-cols-[1fr_auto_auto]">
            <a href="#top" aria-label={`${data.name} home`} className="w-fit font-mono text-sm tracking-tight text-foreground underline-offset-4 hover:underline">{data.breadcrumb}</a>
            <nav aria-label="Primary navigation" className="col-span-2 row-start-2 flex flex-wrap items-center gap-x-3 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-x-4">
              {navigation.map(([href, text]) => (
                <a key={href} href={href} className="inline-flex min-h-8 items-center font-mono text-xs text-secondary underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground hover:underline">{text}</a>
              ))}
            </nav>
            <div className="col-start-2 row-start-1 justify-self-end sm:col-start-3"><ThemeToggle /></div>
          </div>
        </header>

        <main id="main" className="mx-auto max-w-[1008px] space-y-16 px-6 py-16 sm:py-20">
          <section className="mx-auto max-w-[632px]" aria-labelledby="name">
            <div data-hero-reveal className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h1 id="name" className="text-[clamp(1.7rem,8.5vw,2.25rem)] leading-tight font-semibold tracking-tight sm:text-[42px]">{data.name}</h1>
              <HeroSignature />
            </div>
            <p data-hero-reveal className="mt-2 font-mono text-sm leading-relaxed text-secondary">{data.role}</p>
            <p data-hero-reveal className="mt-5 max-w-[58ch] text-base leading-relaxed text-foreground">{data.bio}</p>
            <p data-hero-reveal className="mt-5 inline-flex items-center gap-2 rounded-full border border-tag-line bg-surface px-2.5 py-1 font-mono text-xs text-secondary">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-secondary" />
              {data.availability}
            </p>
            <div data-hero-reveal className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-4">
              <TextLink href={contact.github}>GitHub</TextLink>
              {contact.linkedin && <TextLink href={contact.linkedin}>LinkedIn</TextLink>}
              <TextLink href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${contact.resume}`}>Resume (PDF)</TextLink>
              <CopyEmail email={contact.email} />
            </div>
            <a data-hero-reveal href="#projects" className="group mt-5 inline-flex min-h-9 items-center gap-2 font-mono text-xs text-secondary underline-offset-4 hover:text-foreground hover:underline">
              <ArrowDown size={14} aria-hidden="true" className="text-status transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transform-none" />
              View projects
            </a>
          </section>

          <section id="projects" aria-labelledby="projects-title">
            <SectionHeading id="projects-title" number="01">Selected work</SectionHeading>
            <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {data.projects.map((project) => <ProjectRow key={project.id} project={project} />)}
            </ul>
          </section>

          <section id="skills" className="mx-auto max-w-[632px]" aria-labelledby="skills-title">
            <SectionHeading id="skills-title" number="02">Capabilities</SectionHeading>
            <dl className="grid gap-1.5">
              {data.skills.map(({ label, items }) => (
                <div key={label} className="skill-block grid grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] items-baseline gap-3 rounded-md border border-line px-3 py-3 sm:grid-cols-[10.5rem_1fr]">
                  <dt className="font-mono text-xs text-secondary sm:text-sm">{label}</dt>
                  <dd className="text-base leading-relaxed">{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="experience" className="mx-auto max-w-[632px]" aria-labelledby="experience-title">
            <SectionHeading id="experience-title" number="03">Experience &amp; education</SectionHeading>
            <ol className="divide-y divide-line border-y border-line">
              {[...data.experience, ...data.education].map((entry) => <ExperienceRow key={entry.id} entry={entry} />)}
            </ol>
          </section>

          <section id="contact" className="mx-auto max-w-[632px]" aria-labelledby="contact-title">
            <SectionHeading id="contact-title" number="04">Contact</SectionHeading>
            <p className="text-base leading-relaxed text-secondary">{data.contactNote}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4">
              <a className="inline-flex min-h-8 items-center font-mono text-sm text-secondary underline-offset-4 hover:text-foreground hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a>
              {contact.linkedin && <TextLink href={contact.linkedin}>LinkedIn</TextLink>}
            </div>
          </section>
        </main>

        <footer className="mx-auto flex w-[calc(100%_-_3rem)] max-w-[632px] flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line py-6 font-mono text-xs text-secondary">
          <small className="text-xs">© {data.copyrightYear} {data.name}</small>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5"><span className="status-dot size-1.5 rounded-full bg-status" aria-hidden="true" /><span>{data.footerStatus}<AnimatedEllipsis /></span></span>
            <a href="#top" className="group inline-flex min-h-8 items-center gap-1 underline-offset-4 transition-colors duration-150 ease-out hover:text-foreground hover:underline">
              Back to top
              <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5" />
            </a>
          </div>
        </footer>
      </PortfolioEntrance>
    </>
  );
}
