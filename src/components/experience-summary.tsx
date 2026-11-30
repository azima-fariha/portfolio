import Link from "next/link";
import { Panel } from "@/components/panel";
import { experience } from "@/lib/data";

export function ExperienceSummary() {
  return (
    <Panel as="section" className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Experience</h3>
        <Link href="/resume" className="text-sm font-medium text-accent hover:underline">
          Full résumé →
        </Link>
      </div>
      <ol className="flex flex-col gap-6">
        {experience.map((entry) => (
          <li key={`${entry.org}-${entry.period}`} className="grid gap-1 sm:grid-cols-[1fr_2fr] sm:gap-6">
            <div className="text-sm text-muted">
              {entry.period}
              {entry.current ? (
                <span className="ml-2 rounded-full bg-accent/15 px-2 py-0.5 text-xs text-accent">Current</span>
              ) : null}
            </div>
            <div>
              <p className="font-medium">{entry.role}</p>
              <p className="text-sm text-muted">
                {entry.org} — {entry.location}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
