import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRightIcon, MailIcon, LinkedinIcon, GithubIcon, MapPinIcon, CheckIcon, SparklesIcon } from "lucide-react";
import { profile, stats } from "@/data/profile";

const testLines = [
  'auth › signs in with valid credentials',
  'portfolio › renders live prices',
  'checkout › completes order end-to-end',
  'api › GET /v1/holdings returns 200',
  'ai › summarises report via LLM',
];

const RotatingRole: React.FC = () => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span key={index} className="inline-block animate-role bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-fuchsia-400">
      {profile.roles[index]}
    </span>
  );
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative overflow-hidden pb-8 pt-12 md:pb-12 md:pt-20">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
        <div className="absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-indigo-400/30 blur-3xl dark:bg-indigo-600/20" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl dark:bg-fuchsia-600/10" />
        <div className="absolute left-0 top-64 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl dark:bg-sky-600/10" />
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-sm font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to remote opportunities
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
            Hi, I&apos;m {profile.name.split(' ').slice(0, 2).join(' ')}
            <span className="mt-1 block">{profile.name.split(' ').slice(2).join(' ')}</span>
          </h1>
          <p className="mt-4 text-2xl font-bold sm:text-3xl" aria-live="polite">
            <RotatingRole />
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="group rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-500 px-7 text-white shadow-lg shadow-indigo-500/30 hover:opacity-95 dark:text-white"
            >
              <a href="#projects">
                View my work
                <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-7">
              <a href="#contact">
                <MailIcon /> Get in touch
              </a>
            </Button>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full p-2.5 text-zinc-500 transition-colors hover:bg-white hover:text-indigo-600 dark:hover:bg-zinc-800 dark:hover:text-indigo-400">
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full p-2.5 text-zinc-500 transition-colors hover:bg-white hover:text-indigo-600 dark:hover:bg-zinc-800 dark:hover:text-indigo-400">
                <GithubIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <p className="mt-6 flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <MapPinIcon className="h-4 w-4" /> {profile.location}
          </p>
        </div>

        {/* Visual: test-run card */}
        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-fuchsia-500/20 blur-2xl" aria-hidden="true" />
          <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/90 shadow-2xl shadow-indigo-500/10 backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-900/90">
            <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">npx playwright test</span>
            </div>
            <div className="space-y-2.5 p-5 font-mono text-[13px]">
              {testLines.map((line, i) => (
                <div
                  key={line}
                  className="flex animate-fade-up items-center gap-2.5 text-zinc-700 opacity-0 dark:text-zinc-300"
                  style={{ animationDelay: `${400 + i * 250}ms` }}
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <CheckIcon className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="truncate">{line}</span>
                </div>
              ))}
              <div
                className="mt-4 flex animate-fade-up items-center justify-between border-t border-dashed border-zinc-200 pt-4 opacity-0 dark:border-zinc-700"
                style={{ animationDelay: '1700ms' }}
              >
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">5 passed</span>
                <span className="text-zinc-500">(2.4s)</span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-14 -left-6 hidden animate-float items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-xl sm:flex dark:border-zinc-700 dark:bg-zinc-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-white">
              <SparklesIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">AI + Quality</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">LLM features, tested end-to-end</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-auto mt-24 max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-2xl border border-zinc-200/80 bg-white/70 p-5 text-center backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60">
              <dt className="order-2 mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.label}</dt>
              <dd className="bg-gradient-to-r from-blue-600 to-fuchsia-500 bg-clip-text text-3xl font-extrabold text-transparent sm:text-4xl dark:from-blue-400 dark:to-fuchsia-400">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
