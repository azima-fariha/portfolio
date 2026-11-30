import Image from "next/image";
import { Star, GitFork, Users } from "lucide-react";
import { Panel } from "@/components/panel";
import { ContributionHeatmap } from "@/components/contribution-heatmap";
import { getGithubData } from "@/lib/github";
import { profile } from "@/lib/data";

export async function GithubPanel() {
  const data = await getGithubData(profile.githubUsername);

  if (!data) {
    return (
      <Panel className="flex flex-col justify-between">
        <p className="text-sm text-muted">
          GitHub activity is temporarily unavailable. See the live profile directly:
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="mt-4 text-sm font-medium text-accent hover:underline"
        >
          github.com/{profile.githubUsername} →
        </a>
      </Panel>
    );
  }

  return (
    <Panel className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Image
          src={data.avatarUrl}
          alt={data.username}
          width={48}
          height={48}
          className="rounded-full"
        />
        <div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-sm font-medium hover:text-accent"
          >
            @{data.username}
          </a>
          {data.bio ? <p className="text-sm text-muted">{data.bio}</p> : null}
        </div>
      </div>

      <div className="flex flex-wrap gap-5 text-sm text-muted">
        <span className="flex items-center gap-1.5">
          <Users size={15} /> {data.followers} followers
        </span>
        <span className="flex items-center gap-1.5">
          <GitFork size={15} /> {data.publicRepos} public repos
        </span>
        {data.totalContributions !== null ? (
          <span>{data.totalContributions} contributions in the last year</span>
        ) : null}
      </div>

      {data.calendar ? (
        <ContributionHeatmap days={data.calendar} />
      ) : (
        <p className="text-xs text-muted">
          Contribution calendar requires a GitHub token — showing public repo data only.
        </p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2">
        {data.repos.slice(0, 4).map((repo) => (
          <li key={repo.name}>
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl border border-border p-3 transition-colors hover:border-accent"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-mono text-sm font-medium">{repo.name}</span>
                <span className="flex shrink-0 items-center gap-1 text-xs text-muted">
                  <Star size={12} /> {repo.stars}
                </span>
              </div>
              {repo.description ? (
                <p className="mt-1 line-clamp-2 text-xs text-muted">{repo.description}</p>
              ) : null}
              {repo.language ? (
                <span className="mt-2 inline-block text-xs text-accent">{repo.language}</span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
