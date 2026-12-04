import React from 'react';
import { ArrowUpRightIcon, LockIcon } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { projects, type Project } from "@/data/profile";

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <article className="card-surface hover-lift group flex h-full flex-col overflow-hidden">
    <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${project.accent}`}>
      <div className="absolute inset-0 bg-grid-white opacity-30" aria-hidden="true" />
      <div className="absolute -bottom-10 -right-10 h-36 w-36 rounded-full bg-white/20 blur-2xl transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {project.category}
        </span>
        <h3 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">{project.title}</h3>
      </div>
    </div>

    <div className="flex flex-1 flex-col p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{project.role}</p>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      <div className="mt-6">
        {project.liveLink ? (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
          >
            Visit live site
            <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-500">
            <LockIcon className="h-3.5 w-3.5" /> Private / client project
          </span>
        )}
      </div>
    </div>
  </article>
);

const Projects: React.FC = () => {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-20 bg-zinc-50/70 py-20 md:py-28 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Products I've helped build, automate and ship across AI, healthcare, fintech and enterprise."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 80} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {more.length > 0 && (
          <>
            <h3 className="mb-6 mt-16 text-center text-lg font-semibold text-zinc-900 dark:text-white">More projects</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {more.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <a
                    href={p.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-surface group flex h-full flex-col p-5 transition-colors hover:border-indigo-300 dark:hover:border-indigo-500/50"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-zinc-900 dark:text-white">{p.title}</p>
                        <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">{p.role}</p>
                      </div>
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>
                  </a>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;
