import type { CSSProperties } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { PROFILE } from '../data/profile';
import { asset } from '../lib/asset';
import { TagList } from './TagList';
import styles from './Hero.module.css';

const step = (index: number): CSSProperties => ({ '--i': index }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <h1 id="hero-title" className={`${styles.name} ${styles.rise}`} style={step(0)}>
            {PROFILE.name}
          </h1>
          <p className={`${styles.lede} ${styles.rise}`} style={step(1)}>
            {PROFILE.lede}
          </p>
          <div className={`${styles.bio} ${styles.rise}`} style={step(2)}>
            {PROFILE.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className={`${styles.stack} ${styles.rise}`} style={step(3)}>
            <TagList items={PROFILE.coreStack} label="Core technologies" />
          </div>
          <div className={`${styles.actions} ${styles.rise}`} style={step(4)}>
            <a className="btn btn-primary" href={`mailto:${PROFILE.email}`}>
              <FontAwesomeIcon icon={faEnvelope} />
              Get in touch
            </a>
            <a className="btn btn-ghost" href={PROFILE.github.url} rel="noopener">
              <FontAwesomeIcon icon={faGithub} />
              GitHub
            </a>
            <a className="btn btn-ghost" href={PROFILE.linkedin.url} rel="noopener">
              <FontAwesomeIcon icon={faLinkedin} />
              LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.portraitWrap}>
          <img
            className={styles.portrait}
            src={asset('images/fernando-960.webp')}
            srcSet={`${asset('images/fernando-480.webp')} 480w, ${asset('images/fernando-960.webp')} 960w`}
            sizes="(min-width: 56rem) 22rem, 70vw"
            width={960}
            height={960}
            alt="Portrait of Fernando Duarte"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
