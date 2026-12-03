import { useCallback, useEffect, useState } from 'react';
import { fetchRepos, GitHubError, type GitHubErrorReason, type GitHubRepo } from '../lib/github';

export type ReposState =
  | { status: 'loading' }
  | { status: 'ready'; repos: GitHubRepo[] }
  | { status: 'error'; reason: GitHubErrorReason };

export function useGitHubRepos(user: string): { state: ReposState; retry: () => void } {
  const [state, setState] = useState<ReposState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchRepos(user, controller.signal)
      .then((repos) => setState({ status: 'ready', repos }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: 'error', reason: error instanceof GitHubError ? error.reason : 'network' });
      });
    return () => controller.abort();
  }, [user, attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading' });
    setAttempt((n) => n + 1);
  }, []);

  return { state, retry };
}
