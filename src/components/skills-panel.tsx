import { Panel } from "@/components/panel";
import { skillGroups } from "@/lib/data";

export function SkillsPanel() {
  return (
    <Panel className="flex flex-col gap-4">
      <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Skills</h3>
      <div className="flex flex-col gap-4">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-2 text-sm font-medium text-foreground/80">{group.label}</p>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
