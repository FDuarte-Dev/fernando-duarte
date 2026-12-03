import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faCheck, faCopy } from '@fortawesome/free-solid-svg-icons';
import { PROFILE } from '../data/profile';
import { Section } from './Section';
import styles from './Contact.module.css';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked: the mailto link above still works */
    }
  };

  return (
    <Section id="contact" title="Contact" lead={PROFILE.closing}>
      <div className={styles.panel}>
        <a className={styles.email} href={`mailto:${PROFILE.email}`}>
          {PROFILE.email}
        </a>
        <div className={styles.row}>
          <button type="button" className="btn btn-ghost" onClick={copyEmail}>
            <FontAwesomeIcon icon={copied ? faCheck : faCopy} />
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <span className="visually-hidden" role="status">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>

        <ul className={styles.links}>
          <li>
            <a href={PROFILE.github.url} rel="noopener">
              <FontAwesomeIcon icon={faGithub} fixedWidth />
              github.com/{PROFILE.github.user}
            </a>
          </li>
          <li>
            <a href={PROFILE.linkedin.url} rel="noopener">
              <FontAwesomeIcon icon={faLinkedin} fixedWidth />
              linkedin.com/in/{PROFILE.linkedin.handle}
            </a>
          </li>
        </ul>
      </div>
    </Section>
  );
}
