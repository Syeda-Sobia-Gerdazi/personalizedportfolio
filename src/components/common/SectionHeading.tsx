import React from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ eyebrow, title, description }) => (
  <Reveal className="mx-auto mb-14 max-w-2xl text-center">
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
      {eyebrow}
    </p>
    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
      {title}
    </h2>
    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-500" />
    {description && (
      <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
    )}
  </Reveal>
);

export default SectionHeading;
