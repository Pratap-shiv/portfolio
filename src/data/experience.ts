import type { CareerMilestone, EducationEntry, ExperienceRole } from '@/types'

// Source: public/resume.pdf (Dec 2026). Responsibilities, dates and results are taken from it verbatim or near-verbatim.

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
      'Designed and built the backend and REST APIs consumed by the field data-collection mobile app, serving 50,000+ users.',
      'Documented the REST APIs with Swagger/OpenAPI.',
      'Replaced paper-based census collection, cutting submission turnaround from days to real time.',
      'Built the companion web application (Spring Boot, Spring Security, Hibernate, PostgreSQL, Thymeleaf, JavaScript) used to validate submitted census data and track collection progress.',
      'Deployed on Apache Tomcat with Apache HTTP Server on Linux.',
      'Optimized Hibernate fetch strategies and database indexing so performance held as record volume grew, with no additional infrastructure.',
      'Secured all data in transit between mobile clients and the server using AES encryption and SSL.',
      'Achieved zero security incidents post-launch.',
    ],
    achievements: [
      { value: 'Real time', label: 'Submission turnaround, down from days', tone: 'blue' },
      { value: '50,000+', label: 'Users served by the field app', tone: 'purple' },
      { value: 'Zero', label: 'Security incidents post-launch', tone: 'blue' },
    ],
    tags: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'PostgreSQL', 'Swagger/OpenAPI', 'Thymeleaf', 'JavaScript', 'Tomcat', 'Linux', 'AES', 'SSL'],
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
      'Built the Spring Microservices backend on OracleDB as part of a 15-engineer team.',
      "Powered container terminal workflows for CONCOR, one of India's largest government rail freight operators.",
      'Cut page load times from 30 seconds to 2–3 seconds on a live production platform by refactoring the UI layer with jQuery, TypeScript and Thymeleaf.',
      'Implemented Spring Security with SSL/TLS and strong authentication.',
      "Passed CONCOR's production security review on first submission.",
      'Identified and eliminated processing bottlenecks through performance profiling.',
      'Owned end-to-end production deployment.',
      'Coordinated environment configuration and stakeholders.',
      'Delivered go-live with zero downtime.',
    ],
    achievements: [
      { value: '30s → 2–3s', label: 'Page load times on the live platform', tone: 'purple' },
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
