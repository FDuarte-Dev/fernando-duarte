import { useId, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { DEGREES } from '../data/education';
import type { Course, Degree } from '../data/types';
import { formatRange } from '../lib/dates';
import { Section } from './Section';
import styles from './Education.module.css';

function CourseItem({ course }: { course: Course }) {
  return (
    <li>
      <details className={styles.course}>
        <summary className={styles.summary}>
          <span className={styles.courseName}>{course.name}</span>
          <span className={styles.ects}>{course.ects} ECTS</span>
          <FontAwesomeIcon icon={faChevronDown} className={styles.chevron} size="xs" />
        </summary>
        <div className={styles.courseBody}>
          <p>{course.description}</p>
          {course.projects && course.projects.length > 0 && (
            <dl className={styles.courseProjects}>
              <dt>{course.projects.length > 1 ? 'Projects' : 'Project'}</dt>
              {course.projects.map((project) => (
                <dd key={project.name}>
                  <strong>{project.name}</strong>
                  {project.description}
                </dd>
              ))}
            </dl>
          )}
        </div>
      </details>
    </li>
  );
}

function DegreeBlock({ degree }: { degree: Degree }) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const totalEcts = degree.curriculum.reduce((sum, course) => sum + course.ects, 0);

  return (
    <article className={styles.degree}>
      <h3 className={styles.degreeTitle}>
        {degree.level} in {degree.field}
      </h3>
      <p className={styles.institution}>{degree.institution}</p>
      <p className={styles.degreeMeta}>
        <span>{degree.location}</span>
        <span>{formatRange(degree.start, degree.end)}</span>
        <span>
          {totalEcts} ECTS across {degree.curriculum.length} courses
        </span>
      </p>

      <button
        type="button"
        className="btn btn-ghost"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Hide curriculum' : 'Show curriculum'}
        <FontAwesomeIcon icon={faChevronDown} className={open ? styles.flipped : undefined} size="xs" />
      </button>

      <ul id={listId} className={styles.curriculum} hidden={!open}>
        {degree.curriculum.map((course) => (
          <CourseItem key={course.name} course={course} />
        ))}
      </ul>
    </article>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education" lead="Where the engineering foundations come from.">
      {DEGREES.map((degree) => (
        <DegreeBlock key={degree.id} degree={degree} />
      ))}
    </Section>
  );
}
