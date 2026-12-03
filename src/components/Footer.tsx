import { PROFILE } from '../data/profile';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.row}`}>
        <p>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
        <p>
          Built with React and TypeScript.{' '}
          <a href={PROFILE.sourceUrl} rel="noopener">
            View the source
          </a>
        </p>
      </div>
    </footer>
  );
}
