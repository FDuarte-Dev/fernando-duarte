/** A month in `YYYY-MM` format. */
export type YearMonth = string;

export interface WorkProject {
  name: string;
  location: string;
  start: YearMonth;
  end?: YearMonth;
  tasks: string[];
  languages: string[];
  technologies: string[];
}

export interface Job {
  id: string;
  company: string;
  /** Path relative to the site root, e.g. `images/companies/x.png`. */
  logo: string;
  title: string;
  location: string;
  start: YearMonth;
  end?: YearMonth;
  tasks: string[];
  languages?: string[];
  technologies?: string[];
  projects?: WorkProject[];
}

export interface CourseProject {
  name: string;
  description: string;
}

export interface Course {
  name: string;
  description: string;
  ects: number;
  projects?: CourseProject[];
}

export interface Degree {
  id: string;
  level: string;
  field: string;
  institution: string;
  location: string;
  start: YearMonth;
  end: YearMonth;
  curriculum: Course[];
}

export interface MobileApp {
  name: string;
  description: string;
  /** Path relative to the site root. */
  icon: string;
  /** Kept for the record; the apps are not currently listed on Google Play. */
  storeUrl: string;
}
