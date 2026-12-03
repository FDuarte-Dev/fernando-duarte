import { JOBS } from '../data/experience';
import type { YearMonth } from '../data/types';
import { asset } from '../lib/asset';
import { formatDuration, formatRange } from '../lib/dates';
import { Emphasized } from './Emphasized';
import { Section } from './Section';
import { TagList } from './TagList';
import styles from './Experience.module.css';

function Tasks({ tasks }: { tasks: string[] }) {
  return (
    <ul className={styles.tasks}>
      {tasks.map((task) => (
        <li key={task}>
          <Emphasized text={task} />
        </li>
      ))}
    </ul>
  );
}

function Stack({ languages, technologies }: { languages?: string[]; technologies?: string[] }) {
  if (!languages?.length && !technologies?.length) return null;
  return (
    <dl className={styles.stack}>
      {languages && languages.length > 0 && (
        <div className={styles.stackRow}>
          <dt>Languages</dt>
          <dd>
            <TagList items={languages} label="Languages" />
          </dd>
        </div>
      )}
      {technologies && technologies.length > 0 && (
        <div className={styles.stackRow}>
          <dt>Tech stack</dt>
          <dd>
            <TagList items={technologies} label="Tech stack" />
          </dd>
        </div>
      )}
    </dl>
  );
}

function Period({ start, end }: { start: YearMonth; end?: YearMonth }) {
  return (
    <p className={styles.period}>
      <span>{formatRange(start, end)}</span>
      <span className={styles.duration}>{formatDuration(start, end)}</span>
    </p>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      lead="Backend and cloud-native work across telecoms, hospitality and consulting."
    >
      <ol className={styles.timeline}>
        {JOBS.map((job) => (
          <li key={job.id} className={styles.job}>
            <span className={styles.node} data-current={job.end ? undefined : 'true'} aria-hidden="true" />

            <header className={styles.jobHeader}>
              <div className={styles.logo}>
                <img src={asset(job.logo)} alt="" loading="lazy" />
              </div>
              <div>
                <h3 className={styles.role}>{job.title}</h3>
                <p className={styles.company}>
                  <span>{job.company}</span>
                  <span className={styles.location}>{job.location}</span>
                </p>
                <Period start={job.start} end={job.end} />
              </div>
            </header>

            <Tasks tasks={job.tasks} />
            <Stack languages={job.languages} technologies={job.technologies} />

            {job.projects?.map((project) => (
              <div key={project.name} className={styles.branch}>
                <h4 className={styles.projectName}>{project.name}</h4>
                <p className={styles.company}>
                  <span className={styles.location}>{project.location}</span>
                </p>
                <Period start={project.start} end={project.end} />
                <Tasks tasks={project.tasks} />
                <Stack languages={project.languages} technologies={project.technologies} />
              </div>
            ))}
          </li>
        ))}
      </ol>
    </Section>
  );
}
