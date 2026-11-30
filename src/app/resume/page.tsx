import { ArrowDownToLine } from "lucide-react";
import { Panel } from "@/components/panel";
import { profile, experience, education, certifications, languages } from "@/lib/data";

export const metadata = {
  title: `Résumé — ${profile.name}`,
  description: profile.summary,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Résumé</h1>
          <p className="mt-2 text-muted">{profile.name} · {profile.title}</p>
        </div>
        <a
          href={profile.resumeFile}
          download
          className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          <ArrowDownToLine size={16} /> Download PDF
        </a>
      </div>

      <Panel className="mb-6 flex flex-col gap-6">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Experience</h2>
        <ol className="flex flex-col gap-8">
          {experience.map((entry) => (
            <li key={`${entry.org}-${entry.period}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">{entry.role}</p>
                <p className="text-sm text-muted">{entry.period}</p>
              </div>
              <p className="text-sm text-muted">
                {entry.org} — {entry.location}
              </p>
              <ul className="mt-3 ml-5 list-disc space-y-1.5 text-sm leading-relaxed text-foreground/85">
                {entry.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Panel>

      <div className="mb-6 grid gap-6 sm:grid-cols-2">
        <Panel className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Education</h2>
          <ul className="flex flex-col gap-4">
            {education.map((item) => (
              <li key={item.degree}>
                <p className="font-medium">{item.degree}</p>
                <p className="text-sm text-muted">{item.org}</p>
                <p className="text-sm text-muted">{item.period}</p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel className="flex flex-col gap-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Languages</h2>
          <ul className="flex flex-col gap-2">
            {languages.map((lang) => (
              <li key={lang.name} className="flex justify-between text-sm">
                <span>{lang.name}</span>
                <span className="text-muted">{lang.level}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel className="flex flex-col gap-4">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Certifications</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((group) => (
            <div key={group.group}>
              <p className="mb-2 text-sm font-medium text-foreground/80">{group.group}</p>
              <ul className="ml-5 list-disc space-y-1 text-sm text-foreground/85">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
