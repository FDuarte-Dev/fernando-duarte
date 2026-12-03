import { fetchRepos, GitHubError, selectRepos, type GitHubRepo } from './github';

const repo = (overrides: Partial<GitHubRepo>): GitHubRepo => ({
  id: 1,
  name: 'repo',
  description: null,
  html_url: 'https://github.com/u/repo',
  homepage: null,
  language: null,
  stargazers_count: 0,
  fork: false,
  archived: false,
  pushed_at: '2024-01-01T00:00:00Z',
  ...overrides,
});

describe('selectRepos', () => {
  it('drops forks, archived repos and the profile repository, newest first', () => {
    const result = selectRepos(
      [
        repo({ id: 1, name: 'old', pushed_at: '2021-01-01T00:00:00Z' }),
        repo({ id: 2, name: 'forked', fork: true }),
        repo({ id: 3, name: 'archived', archived: true }),
        repo({ id: 4, name: 'FDuarte-Dev' }),
        repo({ id: 5, name: 'new', pushed_at: '2025-01-01T00:00:00Z' }),
      ],
      'fduarte-dev',
    );
    expect(result.map((r) => r.name)).toEqual(['new', 'old']);
  });
});

describe('fetchRepos', () => {
  beforeEach(() => sessionStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it('reports GitHub rate limiting distinctly from other failures', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 403 }));
    await expect(fetchRepos('u')).rejects.toMatchObject({ reason: 'rate-limit' });
  });

  it('reports network failures', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    await expect(fetchRepos('u')).rejects.toBeInstanceOf(GitHubError);
  });

  it('makes a single request and serves later calls from the cache', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => [repo({})] });
    vi.stubGlobal('fetch', fetchMock);
    await fetchRepos('u');
    await fetchRepos('u');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
