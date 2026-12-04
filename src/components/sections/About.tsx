import React from 'react';
import { Code2, TestTube2, Sparkles, Smartphone, GraduationCap, Award } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { profile, education } from "@/data/profile";

const pillars = [
  { icon: Code2, title: "Front-End Engineering", text: "React, TypeScript, Redux & React Query: reusable, accessible, performant UIs.", color: "from-blue-500 to-indigo-600" },
  { icon: Smartphone, title: "Mobile Development", text: "React Native apps for iOS & Android with real-time API integrations.", color: "from-sky-500 to-cyan-600" },
  { icon: Sparkles, title: "AI Engineering", text: "LLM / AI feature integration and model-integration pipelines.", color: "from-fuchsia-500 to-purple-600" },
  { icon: TestTube2, title: "QA Automation", text: "Cypress, Playwright & Maestro frameworks wired into CI/CD.", color: "from-emerald-500 to-teal-600" },
];

const About: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="About me" title="Engineer who builds it and proves it works" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
          <Reveal className="space-y-5">
            {profile.summary.map((p) => (
              <p key={p.slice(0, 24)} className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
                {p}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, text, color }) => (
                <div key={title} className="card-surface hover-lift p-5">
                  <span className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold text-zinc-900 dark:text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="card-surface h-fit p-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">Education</h3>
            </div>

            <ol className="relative space-y-7 border-l-2 border-indigo-100 pl-6 dark:border-indigo-500/20">
              {education.map((e) => (
                <li key={e.degree} className="relative">
                  <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-white bg-indigo-500 dark:border-zinc-900" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{e.year}</span>
                  <p className="mt-1 font-semibold leading-snug text-zinc-900 dark:text-white">{e.degree}</p>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{e.school}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                    <Award className="h-3.5 w-3.5" /> GPA {e.gpa}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
