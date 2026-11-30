const REVALIDATE_SECONDS = 60 * 60 * 24; // 24h — this data doesn't need to be fresher than that

export type GithubRepo = {
  name: string;
  description: string | null;
  url: string;
  stars: number;
  language: string | null;
};

export type GithubContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

export type GithubData = {
  username: string;
  avatarUrl: string;
  bio: string | null;
  followers: number;
  publicRepos: number;
  repos: GithubRepo[];
  totalContributions: number | null;
  calendar: GithubContributionDay[] | null;
  source: "graphql" | "rest";
};

type GraphQLPinnedResponse = {
  data?: {
    user: {
      login: string;
      avatarUrl: string;
      bio: string | null;
      followers: { totalCount: number };
      repositories: { totalCount: number };
      pinnedItems: {
        nodes: {
          name: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          primaryLanguage: { name: string } | null;
        }[];
      };
      topRepositories: {
        nodes: {
          name: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          primaryLanguage: { name: string } | null;
        }[];
      };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: { date: string; contributionCount: number }[];
          }[];
        };
      };
    };
  };
  errors?: unknown[];
};

function levelFromCount(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

async function fetchViaGraphQL(username: string, token: string): Promise<GithubData> {
  const query = `
    query($login: String!) {
      user(login: $login) {
        login
        avatarUrl
        bio
        followers { totalCount }
        repositories(privacy: PUBLIC) { totalCount }
        pinnedItems(first: 6, types: [REPOSITORY]) {
          nodes {
            ... on Repository {
              name
              description
              url
              stargazerCount
              primaryLanguage { name }
            }
          }
        }
        topRepositories: repositories(
          first: 6
          privacy: PUBLIC
          isFork: false
          orderBy: { field: STARGAZERS, direction: DESC }
        ) {
          nodes {
            name
            description
            url
            stargazerCount
            primaryLanguage { name }
          }
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays { date contributionCount }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) throw new Error(`GitHub GraphQL request failed: ${res.status}`);

  const json: GraphQLPinnedResponse = await res.json();
  if (!json.data?.user) throw new Error("GitHub GraphQL returned no user data");

  const u = json.data.user;
  const days = u.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays);

  return {
    username: u.login,
    avatarUrl: u.avatarUrl,
    bio: u.bio,
    followers: u.followers.totalCount,
    publicRepos: u.repositories.totalCount,
    repos: (u.pinnedItems.nodes.length ? u.pinnedItems.nodes : u.topRepositories.nodes).map((n) => ({
      name: n.name,
      description: n.description,
      url: n.url,
      stars: n.stargazerCount,
      language: n.primaryLanguage?.name ?? null,
    })),
    totalContributions: u.contributionsCollection.contributionCalendar.totalContributions,
    calendar: days.map((d) => ({
      date: d.date,
      count: d.contributionCount,
      level: levelFromCount(d.contributionCount),
    })),
    source: "graphql",
  };
}

async function fetchViaRest(username: string): Promise<GithubData> {
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { next: { revalidate: REVALIDATE_SECONDS } }),
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
      next: { revalidate: REVALIDATE_SECONDS },
    }),
  ]);

  if (!userRes.ok) throw new Error(`GitHub REST user request failed: ${userRes.status}`);

  const user = await userRes.json();
  const repos: Array<{
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    language: string | null;
    fork: boolean;
  }> = reposRes.ok ? await reposRes.json() : [];

  const topRepos = repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      stars: r.stargazers_count,
      language: r.language,
    }));

  return {
    username: user.login,
    avatarUrl: user.avatar_url,
    bio: user.bio ?? null,
    followers: user.followers ?? 0,
    publicRepos: user.public_repos ?? repos.length,
    repos: topRepos,
    totalContributions: null,
    calendar: null,
    source: "rest",
  };
}

export async function getGithubData(username: string): Promise<GithubData | null> {
  const token = process.env.GITHUB_TOKEN;
  try {
    if (token) {
      return await fetchViaGraphQL(username, token);
    }
    return await fetchViaRest(username);
  } catch (graphqlError) {
    if (token) {
      try {
        return await fetchViaRest(username);
      } catch (restError) {
        console.error("GitHub REST fallback failed", restError);
        return null;
      }
    }
    console.error("GitHub REST request failed", graphqlError);
    return null;
  }
}
