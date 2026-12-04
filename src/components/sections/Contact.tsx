import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { MailIcon, LinkedinIcon, GithubIcon, MapPinIcon, SendIcon, CopyIcon, CheckIcon } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/common/Reveal";
import { profile } from "@/data/profile";

// Phone number intentionally omitted for privacy.
const channels = [
  { icon: MailIcon, label: "Email", value: profile.email, href: `mailto:${profile.email}`, color: "from-blue-500 to-indigo-600" },
  { icon: LinkedinIcon, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, color: "from-sky-500 to-blue-700" },
  { icon: GithubIcon, label: "GitHub", value: profile.githubLabel, href: profile.github, color: "from-zinc-600 to-zinc-900" },
  { icon: MapPinIcon, label: "Location", value: profile.location, color: "from-emerald-500 to-teal-600" },
];

type FormState = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;

const inputClass =
  "w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 shadow-sm placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500";

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable; ignore */
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          description="I'm open to new roles, freelance projects and collaborations. Drop me a message and I'll get back to you."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="space-y-4">
            {channels.map(({ icon: Icon, label, value, href, color }) => {
              const content = (
                <>
                  <span className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md transition-transform group-hover:scale-105`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-zinc-500 dark:text-zinc-400">{label}</span>
                    <span className="block truncate font-medium text-zinc-900 dark:text-white">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card-surface group flex items-center gap-4 p-4 transition-colors hover:border-indigo-300 dark:hover:border-indigo-500/50"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="card-surface group flex items-center gap-4 p-4">
                  {content}
                </div>
              );
            })}

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full px-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
              {copied ? "Email copied!" : "Copy email address"}
            </button>
          </Reveal>

          <Reveal delay={120} className="card-surface p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <SendIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">Send me a message</h3>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Name</label>
                  <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={update("name")}
                    aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClass} placeholder="Your name" />
                  {errors.name && <p id="name-error" className="mt-1.5 text-sm text-rose-600">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={update("email")}
                    aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass} placeholder="you@example.com" />
                  {errors.email && <p id="email-error" className="mt-1.5 text-sm text-rose-600">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Message</label>
                <textarea id="message" name="message" rows={5} value={form.message} onChange={update("message")}
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
                  className={inputClass} placeholder="Tell me about your project or role…" />
                {errors.message && <p id="message-error" className="mt-1.5 text-sm text-rose-600">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 dark:text-white"
              >
                <SendIcon /> Send message
              </Button>
              {sent && (
                <p className="text-center text-sm text-emerald-600 dark:text-emerald-400" role="status">
                  Your email app should open with the message ready to send. If it didn&apos;t, email me directly at {profile.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
