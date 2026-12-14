import type { CareerMilestone, EducationEntry, ExperienceRole } from '@/types'

// Source: public/resume.pdf. Responsibilities, dates and results are taken from it verbatim or near-verbatim.

/** Most recent first. */
export const experienceRoles: ExperienceRole[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    company: 'Velocis System Pvt. Ltd.',
    location: 'Noida, India',
    period: 'Mar 2024 – Present',
    current: true,
    project: { name: 'MI-Census', description: 'Government Field Data Collection Platform' },
    responsibilities: [
      'Sole backend engineer: designed and built the full system.',
      'Developed the Spring Boot and Hibernate backend.',
      'Built the mobile-first jQuery/HTML5 frontend.',
      'Replaced paper-based census collection, cutting submission turnaround from days to real time.',
      'Architected REST APIs supporting thousands of concurrent field users without performance degradation.',
      'Optimized Hibernate fetch strategies and database indexing.',
      'Secured data in transit using AES encryption and SSL.',
      'Achieved zero security incidents post-launch.',
    ],
    achievements: [
      { value: 'Real time', label: 'Submission turnaround, down from days', tone: 'blue' },
      { value: '1000s', label: 'Concurrent field users, no degradation', tone: 'purple' },
      { value: 'Zero', label: 'Security incidents post-launch', tone: 'blue' },
    ],
    tags: ['Java', 'Spring Boot', 'Hibernate', 'REST APIs', 'jQuery', 'HTML5', 'AES', 'SSL'],
    tone: 'blue',
  },
  {
    id: 'junior-software-engineer',
    title: 'Junior Software Engineer',
    company: 'Velocis System Pvt. Ltd.',
    location: 'Noida, India',
    period: 'Aug 2022 – Mar 2024',
    project: { name: 'ITMS', description: 'Integrated Terminal Management System (CONCOR)' },
    responsibilities: [
      'Built the Spring Microservices backend on OracleDB.',
      'Worked on container terminal workflows.',
      'Reduced frontend load times by 20% using jQuery, TypeScript and Thymeleaf.',
      'Implemented Spring Security with SSL/TLS and strong authentication.',
      "Passed CONCOR's production security review on first submission.",
      'Identified and eliminated processing bottlenecks through performance profiling.',
      'Owned end-to-end production deployment.',
      'Coordinated environment configuration and stakeholders.',
      'Delivered go-live with zero downtime.',
    ],
    achievements: [
      { value: '20%', label: 'Faster frontend load times', tone: 'purple' },
      { value: '1st try', label: 'Passed CONCOR production security review', tone: 'blue' },
      { value: 'Zero', label: 'Downtime at go-live', tone: 'purple' },
    ],
    tags: ['Java', 'Spring Boot', 'Spring Microservices', 'Spring Security', 'OracleDB', 'jQuery', 'TypeScript', 'Thymeleaf'],
    tone: 'purple',
  },
]

/** Aug 2022 → Mar 2024 = 19 months. */
export const careerMilestone: CareerMilestone = {
  title: 'Promoted in 19 months',
  detail: 'Promoted from Junior Software Engineer to Software Engineer in 19 months.',
  from: 'Junior Software Engineer',
  to: 'Software Engineer',
  date: 'Mar 2024',
  dateTime: '2024-03',
  afterRoleId: 'software-engineer',
}

export const education: EducationEntry = {
  degree: 'B.Tech',
  field: 'Computer Science Engineering',
  institution: 'RKGIT',
  location: 'Ghaziabad',
  university: 'AKTU',
  period: 'Jun 2018 – May 2022',
  gpa: { value: 7.6, scale: 10 },
}
