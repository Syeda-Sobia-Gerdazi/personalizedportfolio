import React from 'react';
import { Code2, Sparkles, TestTube2, Wrench, Braces, ShieldCheck, CheckIcon } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { skillCategories, competencies } from "@/data/profile";

const meta: Record<string, { icon: React.ElementType; color: string }> = {
  frontend: { icon: Code2, color: "from-blue-500 to-indigo-600" },
  ai: { icon: Sparkles, color: "from-fuchsia-500 to-purple-600" },
  qa: { icon: TestTube2, color: "from-emerald-500 to-teal-600" },
  tools: { icon: Wrench, color: "from-amber-500 to-orange-600" },
  languages: { icon: Braces, color: "from-sky-500 to-cyan-600" },
  testing: { icon: ShieldCheck, color: "from-rose-500 to-pink-600" },
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="My technical toolkit"
          description="From building modern interfaces and AI features to automating the tests that keep them reliable."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const { icon: Icon, color } = meta[category.key];
            return (
              <Reveal key={category.key} delay={(i % 3) * 80} className="card-surface hover-lift p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{category.title}</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{category.skills.length} skills</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="chip">{skill}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-600 to-fuchsia-600 p-[1px] shadow-xl shadow-indigo-500/20">
          <div className="rounded-[calc(1.5rem-1px)] bg-white p-8 dark:bg-zinc-950">
            <h3 className="mb-6 text-center text-xl font-semibold text-zinc-900 dark:text-white">Core Competencies</h3>
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-3">
              {competencies.map((c) => (
                <li
                  key={c}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/60 px-3.5 py-1.5 text-sm font-medium text-indigo-800 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-200"
                >
                  <CheckIcon className="h-3.5 w-3.5 text-indigo-500" strokeWidth={3} /> {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
