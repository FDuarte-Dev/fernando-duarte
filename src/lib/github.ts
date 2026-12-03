export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  topics?: string[];
  pushed_at: string;
}

export type GitHubErrorReason = 'rate-limit' | 'network';

export class GitHubError extends Error {
  readonly reason: GitHubErrorReason;
  constructor(reason: GitHubErrorReason) {
    super(`GitHub request failed: ${reason}`);
    this.reason = reason;
  }
}

const CACHE_TTL_MS = 60 * 60 * 1000;
const cacheKey = (user: string) => `gh-repos:v1:${user}`;

/**
 * Keeps original public work: drops forks, archived repos, and the special
 * profile repository (named after the user), newest activity first.
 */
export function selectRepos(repos: GitHubRepo[], user: string): GitHubRepo[] {
  return repos
    .filter((r) => !r.fork && !r.archived && r.name.toLowerCase() !== user.toLowerCase())
    .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at));
}

function readCache(user: string): GitHubRepo[] | null {
  try {
    const raw = sessionStorage.getItem(cacheKey(user));
    if (!raw) return null;
    const { savedAt, repos } = JSON.parse(raw) as { savedAt: number; repos: GitHubRepo[] };
    return Date.now() - savedAt < CACHE_TTL_MS ? repos : null;
  } catch {
    return null;
  }
}

function writeCache(user: string, repos: GitHubRepo[]): void {
  try {
    sessionStorage.setItem(cacheKey(user), JSON.stringify({ savedAt: Date.now(), repos }));
  } catch {
    /* storage unavailable: caching is best-effort */
  }
}

/**
 * One request for the whole list (the old site made 2 extra requests per repo,
 * which exhausted GitHub's unauthenticated limit of 60 requests/hour).
 */
export async function fetchRepos(user: string, signal?: AbortSignal): Promise<GitHubRepo[]> {
  const cached = readCache(user);
  if (cached) return cached;

  let response: Response;
  try {
    response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(user)}/repos?type=owner&sort=pushed&per_page=100`,
      { headers: { Accept: 'application/vnd.github+json' }, signal },
    );
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new GitHubError('network');
  }

  if (response.status === 403 || response.status === 429) throw new GitHubError('rate-limit');
  if (!response.ok) throw new GitHubError('network');

  const repos = selectRepos((await response.json()) as GitHubRepo[], user);
  writeCache(user, repos);
  return repos;
}
