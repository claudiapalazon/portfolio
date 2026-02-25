export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  homepage: string | null;
  html_url: string;
  topics?: string[];
  openGraphImageUrl?: string;
}

export type GitHubLanguages = Record<string, number>;

const FEATURED_REPOS = [
  "weather-app",
  "dashboard-layout-react",
  "mobile-app-layout",
  "interactive-cv"
] as const;

async function fetchOgImages(names: string[]): Promise<Record<string, string>> {
  if (names.length === 0) return {};

  const aliases = names.map((name, i) => ({ name, alias: `r${i}` }));
  const query = `query {
    ${aliases
      .map(
        ({ name, alias }) =>
          `${alias}: repository(owner: "claudiapalazon", name: "${name}") { openGraphImageUrl }`
      )
      .join("\n")}
  }`;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  if (!res.ok) return {};

  const { data } = (await res.json()) as {
    data: Record<string, { openGraphImageUrl: string }>;
  };
  return Object.fromEntries(
    aliases.map(({ name, alias }) => [
      name,
      data?.[alias]?.openGraphImageUrl ?? "",
    ])
  );
}

export async function getRepos(): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/claudiapalazon/repos`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch repositories");
  }

  const data = (await res.json()) as GitHubRepo[];
  const filtered = data.filter((repo) =>
    FEATURED_REPOS.includes(repo.name as (typeof FEATURED_REPOS)[number])
  );
  const sorted = [...filtered].sort(
    (a, b) =>
      FEATURED_REPOS.indexOf(a.name as (typeof FEATURED_REPOS)[number]) -
      FEATURED_REPOS.indexOf(b.name as (typeof FEATURED_REPOS)[number])
  );

  const ogImages = await fetchOgImages(sorted.map((r) => r.name));
  return sorted.map((repo) => ({
    ...repo,
    openGraphImageUrl: ogImages[repo.name],
  }));
}

export async function getRepo(name: string): Promise<GitHubRepo> {
  const res = await fetch(
    `https://api.github.com/repos/claudiapalazon/${name}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch repository");
  }

  const data = (await res.json()) as GitHubRepo;
  const ogImages = await fetchOgImages([name]);
  return { ...data, openGraphImageUrl: ogImages[name] };
}

export async function getRepoLanguages(name: string): Promise<GitHubLanguages> {
  const res = await fetch(
    `https://api.github.com/repos/claudiapalazon/${name}/languages`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    return {};
  }

  return (await res.json()) as GitHubLanguages;
}
