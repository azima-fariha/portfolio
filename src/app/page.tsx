import { Hero } from "@/components/hero";
import { GithubPanel } from "@/components/github-panel";
import { SkillsPanel } from "@/components/skills-panel";
import { ProjectCard } from "@/components/project-card";
import { ExperienceSummary } from "@/components/experience-summary";
import { ContactPanel } from "@/components/contact-panel";
import { getFeaturedProjects } from "@/lib/projects";

export default function Home() {
  const projects = getFeaturedProjects();

  return (
    <div className="flex flex-col gap-16 pb-24 sm:gap-24">
      <Hero />

      <section id="about" className="mx-auto grid w-full max-w-5xl gap-6 px-6 sm:grid-cols-2">
        <GithubPanel />
        <SkillsPanel />
      </section>

      <section id="projects" className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Featured Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6">
        <ExperienceSummary />
      </section>

      <section id="contact" className="mx-auto w-full max-w-5xl px-6">
        <ContactPanel />
      </section>
    </div>
  );
}
