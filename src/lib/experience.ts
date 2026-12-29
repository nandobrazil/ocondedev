import type { Job } from '../data/experience';

export interface Employer {
  company: string;
  period: string;
  jobs: Job[];
}

const joinPeriods = (jobs: Job[]) => {
  const [start] = jobs[jobs.length - 1].period.split(' – ');
  const [, end] = jobs[0].period.split(' – ');
  return `${start} – ${end}`;
};

export const groupByEmployer = (jobs: Job[]): Employer[] =>
  [...new Set(jobs.map((job) => job.company))].map((company) => {
    const ownJobs = jobs.filter((job) => job.company === company);
    return { company, period: joinPeriods(ownJobs), jobs: ownJobs };
  });
