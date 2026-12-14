import { Container, MapPinned, Ticket } from 'lucide-react'
import type { Project } from '@/types'

// Source: public/resume.pdf. Every claim, result and responsibility below comes
// from it. `implementation` = built and running; `roadmap` = planned only.

export const projects: Project[] = [
  {
    id: 'mi-census',
    name: 'MI-Census',
    category: 'Flagship · Government platform',
    tagline: 'Government field data collection platform',
    role: 'Sole backend engineer',
    organisation: 'Velocis System Pvt. Ltd.',
    period: 'Mar 2024 – Present',
    status: { label: 'In production', kind: 'production' },
    featured: true,
    accent: 'blue',
    icon: MapPinned,
    summary:
      'Replaced paper-based census collection with a Spring Boot platform used by thousands of field users. I designed and built the full system as its sole backend engineer.',
    cardHighlights: ['Days to real-time submissions', 'Thousands of concurrent field users', 'Zero security incidents post-launch'],
    tags: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate', 'SQL database'],

    overview:
      'MI-Census is a government field data collection platform that replaced paper-based census collection. Field users enter data through a mobile-first jQuery/HTML5 frontend backed by a Spring Boot and Hibernate system, which I designed and built as the sole backend engineer.',
    challenge:
      'Census data was collected on paper, so submissions took days to reach the system. The replacement had to support thousands of field users entering data at the same time, secure every record in transit between mobile devices and the server, and keep performing as record volume grew.',
    contribution: [
      'Designed and built the full system end to end as the sole backend engineer',
      'Architected the REST API layer from scratch',
      'Built the Spring Boot + Hibernate backend and the mobile-first jQuery/HTML5 frontend',
      'Support the live platform in production',
    ],
    implementation: [
      {
        label: 'Sole backend engineer',
        detail: 'Owned the backend from design to production: Spring Boot application layer, Hibernate persistence and the API contract used by the mobile frontend.',
      },
      {
        label: 'Secure backend APIs',
        detail: 'A REST API layer designed from scratch that supports thousands of field users entering data concurrently with no performance degradation.',
      },
      {
        label: 'AES encryption',
        detail: 'All data travelling between the mobile clients and the server is AES-encrypted.',
      },
      {
        label: 'SSL',
        detail: 'Client–server traffic runs over SSL. Together with AES, this has kept the platform at zero security incidents post-launch.',
      },
      {
        label: 'Database indexing',
        detail: 'Indexes tuned so performance held as record volume grew, with no additional infrastructure.',
      },
      {
        label: 'Hibernate fetch optimization',
        detail: 'Fetch strategies optimized to keep queries efficient as data grew.',
      },
      {
        label: 'Production application support',
        detail: 'As the only backend engineer, I support the platform in production for its field users.',
      },
    ],
    architectureId: 'mi-census',
    stack: [
      { label: 'Backend', items: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate'] },
      { label: 'Data', items: ['SQL database'] },
      { label: 'Frontend', items: ['jQuery', 'HTML5'] },
      { label: 'Security', items: ['AES encryption', 'SSL'] },
    ],
    outcomes: [
      'Submission turnaround cut from days to real time',
      'Thousands of field users entering data concurrently with no performance degradation',
      'Performance held as record volume grew, with no additional infrastructure',
      'Zero security incidents post-launch',
    ],
    linksNote: 'Client system built for a government organisation. Its source code and deployment are not public.',
  },
  {
    id: 'itms',
    name: 'CONCOR ITMS',
    category: 'Enterprise logistics',
    tagline: 'Integrated Terminal Management System for CONCOR',
    role: 'Junior Software Engineer',
    organisation: 'Velocis System Pvt. Ltd.',
    period: 'Aug 2022 – Mar 2024',
    status: { label: 'In production', kind: 'production' },
    accent: 'purple',
    icon: Container,
    summary:
      "Spring microservices on OracleDB powering container terminal workflows for CONCOR, one of India's largest government rail freight operators.",
    cardHighlights: ['Passed security review on first submission', '20% faster frontend load times', 'Zero-downtime go-live'],
    tags: ['Java', 'Spring Boot', 'Microservices', 'Spring Security', 'OracleDB'],

    overview:
      "ITMS (Integrated Terminal Management System) runs container terminal workflows for CONCOR, one of India's largest government rail freight operators. I worked on its Spring microservices backend on OracleDB, its UI layer, its security and its production rollout.",
    challenge:
      "Terminal operations run on the platform every day, so processing bottlenecks turned directly into operational delays. The system also had to pass CONCOR's production security review and go live without downtime.",
    contribution: [
      'Built the Spring Microservices backend on OracleDB',
      'Implemented Spring Security with SSL/TLS and strong authentication',
      'Refactored the UI layer with jQuery, TypeScript and Thymeleaf',
      'Owned end-to-end production deployment: environment configuration, stakeholder coordination and go-live',
    ],
    implementation: [
      {
        label: 'Enterprise backend development',
        detail: 'Backend for the container terminal workflows CONCOR runs every day.',
      },
      {
        label: 'Microservices architecture',
        detail: 'Built as Spring microservices on OracleDB.',
      },
      {
        label: 'Security implementation',
        detail: "Spring Security with SSL/TLS and strong authentication, which passed CONCOR's production security review on first submission.",
      },
      {
        label: 'Performance profiling',
        detail: 'Targeted profiling found and removed processing bottlenecks, reducing delays in daily terminal operations.',
      },
      {
        label: 'Production deployment',
        detail: 'Owned the rollout end to end: environment configuration, stakeholder coordination and go-live with zero downtime.',
      },
      {
        label: 'Frontend performance',
        detail: 'Refactored the UI layer with jQuery, TypeScript and Thymeleaf, cutting load times on the live platform by 20%.',
      },
    ],
    architectureId: 'itms',
    stack: [
      { label: 'Backend', items: ['Java', 'Spring Boot', 'Spring Microservices', 'Spring Security'] },
      { label: 'Data', items: ['OracleDB'] },
      { label: 'Frontend', items: ['jQuery', 'TypeScript', 'Thymeleaf'] },
      { label: 'Security', items: ['SSL/TLS'] },
    ],
    outcomes: [
      "Passed CONCOR's production security review on first submission",
      'Frontend load times reduced by 20% on the live platform, improving operator throughput',
      'Processing bottlenecks removed, reducing delays in daily terminal operations',
      'Zero-downtime go-live',
    ],
    linksNote: 'Client system built for CONCOR. Its source code and deployment are not public.',
  },
  {
    id: 'smartdesk',
    name: 'SmartDesk',
    category: 'Personal project · Open source',
    tagline: 'Helpdesk support ticket platform',
    role: 'Solo developer',
    organisation: 'Open source',
    period: 'Dec 2026 – Present',
    status: { label: 'In development', kind: 'development' },
    accent: 'aurora',
    icon: Ticket,
    summary:
      'A ticket-service REST API running as a Docker Compose stack with PostgreSQL and Redis caching. Built in the open and actively in development.',
    cardHighlights: ['Redis-cached ticket reads', 'Flyway-owned schema', 'Health-checked Compose stack'],
    tags: ['Java 21', 'Spring Boot 4', 'PostgreSQL', 'Redis', 'Flyway', 'Docker Compose'],

    overview:
      'SmartDesk is my open-source helpdesk platform. Its ticket service exposes a REST API to create, list, fetch and update the status of tickets, and runs as a Docker Compose stack with PostgreSQL 16 and Redis.',
    challenge:
      'Support teams need a dependable way to log and track tickets. I am using SmartDesk to build that service the way production teams do: versioned schema migrations, consistent error responses, caching for repeat reads and a reproducible containerized environment.',
    contribution: [
      'Solo project: design, implementation and infrastructure',
      'Designed the ticket-service REST API and its Flyway-managed schema',
      'Containerized the service and its dependencies with Docker and Docker Compose',
      'Developing it in the open on GitHub',
    ],
    implementation: [
      {
        label: 'REST API architecture',
        detail: 'Ticket endpoints (create, list, get, status update) with record DTOs, Bean Validation and RFC 9457 ProblemDetail error responses.',
      },
      {
        label: 'Redis caching',
        detail: 'Ticket reads cached with Spring Cache, a JSON serializer and a 10-minute TTL. SQL logs confirm repeat reads are served from Redis without hitting the database.',
      },
      {
        label: 'Database migrations',
        detail: 'The schema is owned by Flyway migrations; Hibernate runs in validate-only mode.',
      },
      {
        label: 'Containerized local environment',
        detail: 'Multi-stage Dockerfile (cached dependency layer, JRE Alpine runtime, non-root user) and a Docker Compose stack, with secrets kept in a git-ignored .env.',
      },
      {
        label: 'Service health checks',
        detail: 'The app container starts only after PostgreSQL and Redis pass their health checks.',
      },
    ],
    roadmap: ['Cache eviction', 'Rate limiting', 'Kafka-based notification service', 'API gateway', 'Testcontainers tests', 'CI pipeline'],
    architectureId: 'smartdesk',
    stack: [
      { label: 'Backend', items: ['Java 21', 'Spring Boot 4', 'Spring Data JPA', 'Bean Validation'] },
      { label: 'Data', items: ['PostgreSQL 16', 'Flyway', 'Redis'] },
      { label: 'Infrastructure', items: ['Docker', 'Docker Compose'] },
    ],
    outcomes: [
      'Ticket-service API (create, list, get, status update) implemented and running in Docker Compose',
      'Repeat ticket reads served from Redis without hitting the database, verified through SQL logs',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/Pratap-shiv/smartdesk', kind: 'github' }],
  },
]
