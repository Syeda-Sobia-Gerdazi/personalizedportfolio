import React, { useState } from 'react';
import { BriefcaseIcon, CalendarIcon, MapPinIcon, ChevronDownIcon } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { experiences, type Experience as ExperienceItem } from "@/data/profile";
import { cn } from "@/lib/utils";

const COLLAPSED_POINTS = 4;

const ExperienceCard: React.FC<{ exp: ExperienceItem }> = ({ exp }) => {
  const [expanded, setExpanded] = useState(false);
  const allPoints = exp.groups.reduce((n, g) => n + g.points.length, 0);
  const canExpand = allPoints > COLLAPSED_POINTS;

  // When collapsed, show only the first few bullets across groups
  let budget = expanded ? Infinity : COLLAPSED_POINTS;
  const visibleGroups = exp.groups
    .map((g) => {
      const points = g.points.slice(0, Math.max(0, budget));
      budget -= points.length;
      return { ...g, points };
    })
    .filter((g) => g.points.length > 0);

  return (
    <div className="card-surface hover-lift p-6 sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-bold leading-snug text-zinc-900 sm:text-xl dark:text-white">{exp.position}</h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-indigo-400">
              <BriefcaseIcon className="h-4 w-4" /> {exp.company}
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
              <MapPinIcon className="h-4 w-4" /> {exp.location}
            </span>
          </div>
        </div>
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-medium',
            exp.current
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
              : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
          )}
        >
          <CalendarIcon className="h-3.5 w-3.5" /> {exp.period}
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {visibleGroups.map((g, gi) => (
          <div key={g.title ?? gi}>
            {g.title && (
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{g.title}</h4>
            )}
            <ul className="space-y-2">
              {g.points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {canExpand && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          {expanded ? 'Show less' : `Show ${allPoints - COLLAPSED_POINTS} more`}
          <ChevronDownIcon className={cn('h-4 w-4 transition-transform', expanded && 'rotate-180')} />
        </button>
      )}

      <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-100 pt-5 dark:border-zinc-800">
        {exp.tools.map((tool) => (
          <span key={tool} className="chip">{tool}</span>
        ))}
      </div>
    </div>
  );
};

const Experience: React.FC = () => {
  return (
    <section id="experience" className="scroll-mt-20 bg-zinc-50/70 py-20 md:py-28 dark:bg-zinc-900/40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="6+ years across AI, front-end, mobile and quality engineering for fintech, healthcare and consumer products."
        />

        <div className="relative md:pl-10">
          <div className="absolute bottom-0 left-[11px] top-2 hidden w-0.5 bg-gradient-to-b from-indigo-500 via-fuchsia-400 to-transparent md:block" aria-hidden="true" />
          <ol className="space-y-8">
          {experiences.map((exp, i) => (
            <Reveal as="li" key={`${exp.company}-${exp.position}`} delay={Math.min(i, 3) * 60} className="relative">
              <span
                className={cn(
                  'absolute -left-10 top-7 hidden h-6 w-6 items-center justify-center rounded-full border-4 border-zinc-50 md:flex dark:border-zinc-950',
                  exp.current ? 'bg-emerald-500' : 'bg-indigo-500'
                )}
                aria-hidden="true"
              />
              <ExperienceCard exp={exp} />
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
