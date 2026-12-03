import { APPS } from '../data/apps';
import { asset } from '../lib/asset';
import { Section } from './Section';
import styles from './Apps.module.css';

export function Apps() {
  return (
    <Section
      id="apps"
      title="Mobile apps"
      lead="Small Android apps I published on Google Play. They’re not currently available."
    >
      <ul className={styles.list}>
        {APPS.map((app) => (
          <li key={app.name} className={styles.item}>
            <img className={styles.icon} src={asset(app.icon)} alt="" width={64} height={64} loading="lazy" />
            <div>
              <h3 className={styles.name}>{app.name}</h3>
              <p className={styles.description}>{app.description}</p>
            </div>
            <p className={styles.status}>Currently unavailable</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
