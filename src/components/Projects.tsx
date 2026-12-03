import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare, faRotateRight, faStar } from '@fortawesome/free-solid-svg-icons';
import { PROFILE } from '../data/profile';
import { useGitHubRepos } from '../hooks/useGitHubRepos';
import type { GitHubRepo } from '../lib/github';
import { formatMonth } from '../lib/dates';
import { Section } from './Section';
import styles from './Projects.module.css';

function RepoTile({ repo }: { repo: GitHubRepo }) {
  const topics = (repo.topics ?? []).slice(0, 4);
  const updated = formatMonth(repo.pushed_at.slice(0, 7));
  return (
    <li className={styles.tile}>
      <h3 className={styles.name}>
        {/* The title link is stretched over the whole tile; secondary links sit above it. */}
        <a href={repo.html_url} className={styles.stretched} rel="noopener">
          {repo.name}
        </a>
      </h3>
      <p className={styles.description}>{repo.description ?? 'No description provided.'}</p>

      {(repo.language || topics.length > 0) && (
        <ul className={styles.meta} aria-label="Languages and topics">
          {repo.language && (
            <li className={styles.language}>
              <span className={styles.dot} aria-hidden="true" />
              {repo.language}
            </li>
          )}
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      )}

      <div className={styles.footer}>
        <span>Updated {updated}</span>
        {repo.stargazers_count > 0 && (
          <span>
            <FontAwesomeIcon icon={faStar} /> {repo.stargazers_count}
            <span className="visually-hidden"> stars</span>
          </span>
        )}
        <span className={styles.links}>
          <a href={`${repo.html_url}#readme`} rel="noopener">
            README
          </a>
          {repo.homepage && (
            <a href={repo.homepage} rel="noopener">
              Live site
              <span className="visually-hidden"> for {repo.name}</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
            </a>
          )}
        </span>
      </div>
    </li>
  );
}

function Skeleton() {
  return (
    <ul className={styles.grid} aria-hidden="true">
      {[0, 1, 2, 3].map((n) => (
        <li key={n} className={`${styles.tile} ${styles.skeleton}`} />
      ))}
    </ul>
  );
}

export function Projects() {
  const { state, retry } = useGitHubRepos(PROFILE.github.user);

  return (
    <Section
      id="projects"
      title="Projects"
      lead="Public repositories from GitHub, most recently active first."
    >
      <div aria-live="polite" aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && (
          <>
            <p className="visually-hidden">Loading repositories…</p>
            <Skeleton />
          </>
        )}

        {state.status === 'ready' && state.repos.length > 0 && (
          <ul className={styles.grid}>
            {state.repos.map((repo) => (
              <RepoTile key={repo.id} repo={repo} />
            ))}
          </ul>
        )}

        {state.status === 'ready' && state.repos.length === 0 && (
          <div className={styles.notice}>
            <p>No public repositories to show yet.</p>
            <a className="btn btn-ghost" href={PROFILE.github.url} rel="noopener">
              <FontAwesomeIcon icon={faGithub} />
              Visit GitHub profile
            </a>
          </div>
        )}

        {state.status === 'error' && (
          <div className={styles.notice} role="alert">
            <p>
              {state.reason === 'rate-limit'
                ? 'GitHub is limiting requests from this network right now. Try again in a few minutes.'
                : 'The repository list could not be loaded. Check your connection and try again.'}
            </p>
            <div className={styles.noticeActions}>
              <button type="button" className="btn btn-ghost" onClick={retry}>
                <FontAwesomeIcon icon={faRotateRight} />
                Try again
              </button>
              <a className="btn btn-ghost" href={PROFILE.github.url} rel="noopener">
                <FontAwesomeIcon icon={faGithub} />
                Open GitHub profile
              </a>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
