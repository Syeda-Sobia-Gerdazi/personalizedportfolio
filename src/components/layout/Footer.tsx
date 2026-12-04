import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon, ArrowUpIcon } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { href: `mailto:${profile.email}`, label: 'Email', icon: MailIcon },
  { href: profile.github, label: 'GitHub', icon: GithubIcon },
  { href: profile.linkedin, label: 'LinkedIn', icon: LinkedinIcon },
];

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-200 bg-white/60 py-8 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          &copy; {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>

        <div className="flex items-center gap-2">
          {links.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="rounded-full p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-indigo-600 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-indigo-400"
              aria-label={label}
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
          <a
            href="#home"
            className="ml-2 rounded-full border border-zinc-200 p-2 text-zinc-500 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-indigo-400"
            aria-label="Back to top"
          >
            <ArrowUpIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
