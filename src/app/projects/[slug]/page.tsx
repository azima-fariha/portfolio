import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { mdxComponents } from "@/components/mdx-components";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/#projects" className="flex items-center gap-2 text-sm text-muted hover:text-foreground">
        <ArrowLeft size={14} /> Back to projects
      </Link>

      <header className="mt-6 mb-10">
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-3 text-muted">
          {project.period} · {project.role}
        </p>
        <p className="mt-4 text-lg leading-relaxed text-foreground/80">{project.summary}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.proprietary ? (
            <span className="flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-muted">
              <Lock size={11} /> Proprietary
            </span>
          ) : null}
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted">
              {tag}
            </span>
          ))}
        </div>

        {project.repo ? (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex w-fit items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            View repository <ArrowUpRight size={14} />
          </a>
        ) : null}
      </header>

      <div className="prose-custom">
        <MDXRemote source={project.content} components={mdxComponents} />
      </div>
    </article>
  );
}
