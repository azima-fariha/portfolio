import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-3 rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-accent sm:p-8"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-medium">{project.title}</h3>
        <ArrowUpRight
          size={18}
          className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>
      <p className="text-sm text-muted">{project.period} · {project.role}</p>
      <p className="text-sm leading-relaxed text-foreground/80">{project.summary}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        {project.proprietary ? (
          <span className="flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-muted">
            <Lock size={11} /> Proprietary
          </span>
        ) : null}
        {project.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
