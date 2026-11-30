import { Mail, MapPin } from "lucide-react";
import { Panel } from "@/components/panel";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/lib/data";

export function ContactPanel() {
  return (
    <Panel as="section" className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Get in touch</h3>
        <p className="mt-2 max-w-md text-balance text-lg">
          Open to AI engineering and applied ML/LLM roles — happy to talk about agentic systems,
          RAG, or data science work.
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
          <MapPin size={14} /> {profile.location}
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:items-end">
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          <Mail size={16} /> {profile.email}
        </a>
        <div className="flex gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon className="size-[15px]" /> GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="size-[15px]" /> LinkedIn
          </a>
        </div>
      </div>
    </Panel>
  );
}
