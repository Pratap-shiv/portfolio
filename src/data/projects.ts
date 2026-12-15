import { Container, MapPinned, Ticket } from 'lucide-react'
import type { Project } from '@/types'

// Source: public/resume.pdf (Dec 2026). Every claim, result and responsibility below comes
// from it. `implementation` = built and running; `roadmap` = planned only.

export const projects: Project[] = [
  {
    id: 'mi-census',
    name: 'MI-Census',
    category: 'Flagship · Government platform',
    tagline: 'Government field data collection platform',
    role: 'Software Engineer · backend owner',
    organisation: 'Velocis System Pvt. Ltd.',
    period: 'Mar 2024 – Present',
    status: { label: 'In production', kind: 'production' },
    featured: true,
    accent: 'blue',
    icon: MapPinned,
    summary:
      'Backend and REST APIs for a government census platform serving 50,000+ users through an Android field app, replacing paper-based collection and cutting submission turnaround from days to real time.',
    cardHighlights: ['50,000+ users served', 'Days to real-time submissions', 'Zero security incidents post-launch'],
    tags: ['Java', 'Spring Boot', 'REST APIs', 'Hibernate', 'PostgreSQL', 'Swagger/OpenAPI'],

    overview:
      'MI-Census is a government field data collection platform that replaced paper-based census collection. I designed and built the backend and the REST APIs consumed by its Android field data-collection app, which serves 50,000+ users, and built the companion web application used to validate submitted census data and track collection progress.',
    challenge:
      'Census data was collected on paper, so submissions took days to reach the system. The replacement had to serve a large field workforce through a mobile app, secure every record in transit between devices and the server, keep performing as record volume grew, and provide a way to validate submitted data and track collection progress.',
    contribution: [
      'Designed and built the backend and REST APIs consumed by the field data-collection app',
      'Documented the APIs with Swagger/OpenAPI',
      'Built the companion web application for data validation and progress tracking',
      'Deployed on Apache Tomcat with Apache HTTP Server on Linux',
    ],
    implementation: [
      {
        label: 'Backend and REST APIs',
        detail: 'Spring Boot backend and REST APIs consumed by the Android field data-collection app, serving 50,000+ users.',
      },
      {
        label: 'Swagger/OpenAPI documentation',
        detail: 'The REST APIs are documented with Swagger/OpenAPI.',
      },
      {
        label: 'Companion web application',
        detail: 'Built with Spring Boot, Spring Security, Hibernate, PostgreSQL, Thymeleaf and JavaScript, used to validate submitted census data and track collection progress.',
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
        label: 'Production deployment',
        detail: 'Deployed on Apache Tomcat with Apache HTTP Server on Linux.',
      },
    ],
    architectureId: 'mi-census',
    stack: [
      { label: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'REST APIs', 'Swagger/OpenAPI'] },
      { label: 'Data', items: ['PostgreSQL'] },
      { label: 'Web app', items: ['Thymeleaf', 'JavaScript'] },
      { label: 'Security', items: ['AES encryption', 'SSL'] },
      { label: 'Infrastructure', items: ['Apache Tomcat', 'Apache HTTP Server', 'Linux'] },
    ],
    outcomes: [
      'Submission turnaround cut from days to real time',
      'Serving 50,000+ users through the field data-collection app',
      'Performance held as record volume grew, with no additional infrastructure',
      'Zero security incidents post-launch',
    ],
    links: [
      { label: 'wrcensus.mowr.gov.in', href: 'https://wrcensus.mowr.gov.in/', kind: 'demo' },
      { label: 'Android app on Google Play', href: 'https://play.google.com/store/apps/details?id=in.gov.seventhcensusmi', kind: 'demo' },
    ],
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
    cardHighlights: ['Page loads cut from 30s to 2–3s', 'Passed security review on first submission', 'Zero-downtime go-live'],
    tags: ['Java', 'Spring Boot', 'Microservices', 'Spring Security', 'OracleDB'],

    overview:
      "ITMS (Integrated Terminal Management System) runs container terminal workflows for CONCOR, one of India's largest government rail freight operators. As part of a 15-engineer team, I worked on its Spring microservices backend on OracleDB, its UI layer, its security and its production rollout.",
    challenge:
      "Terminal operations run on the platform every day, so processing bottlenecks turned directly into operational delays. The system also had to pass CONCOR's production security review and go live without downtime.",
    contribution: [
      'Built the Spring Microservices backend on OracleDB as part of a 15-engineer team',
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
        detail: 'Built as Spring microservices on OracleDB, as part of a 15-engineer team.',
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
        detail: 'Refactored the UI layer with jQuery, TypeScript and Thymeleaf, cutting page load times on the live platform from 30 seconds to 2–3 seconds.',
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
      'Page load times cut from 30 seconds to 2–3 seconds on the live platform, improving operator throughput',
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
      'A ticket-service REST API running as a Docker Compose stack with PostgreSQL, Redis caching and rate limiting. It keeps serving tickets when Redis is down. Built in the open and actively in development.',
    cardHighlights: ['Redis-cached ticket reads', 'Keeps working when Redis is down', 'Rate-limited ticket creation'],
    tags: ['Java 21', 'Spring Boot 4', 'Spring Data JPA', 'PostgreSQL 16', 'Redis', 'Flyway', 'Docker Compose'],

    overview:
      'SmartDesk is my open-source helpdesk platform. Its ticket service exposes a REST API to create, list, fetch and update the status of tickets, and runs as a Docker Compose stack with PostgreSQL 16 and Redis.',
    challenge:
      'Support teams need a dependable way to log and track tickets. I am using SmartDesk to build that service the way production teams do: versioned schema migrations, consistent error responses, caching for repeat reads, graceful handling of a Redis outage and a reproducible containerized environment.',
    contribution: [
      'Solo project: design, implementation and infrastructure',
      'Designed the ticket-service REST API and its Flyway-managed schema',
      'Containerized the service and its dependencies with Docker and Docker Compose',
      'Developing it in the open on GitHub',
    ],
    implementation: [
      {
        label: 'REST API architecture',
        detail: 'Ticket-service endpoints (create, list, get, status update) on Spring Data JPA, with record DTOs, Bean Validation and RFC 9457 ProblemDetail error responses.',
      },
      {
        label: 'Redis caching',
        detail: 'Ticket reads cached with Spring Cache, a JSON serializer and a 10-minute TTL, and refreshed when a ticket changes status. SQL logs confirm repeat reads are served from Redis without hitting the database.',
      },
      {
        label: 'Redis outage fallback',
        detail: 'With 1-second timeouts and a cache error handler, reads fall back to PostgreSQL when Redis is down. The same request went from a 500 error after 60 seconds to a 200 in about 1.2 seconds.',
      },
      {
        label: 'Rate limiting',
        detail: 'Each IP can create 5 tickets per minute, then gets HTTP 429 with Retry-After. A Lua script increments the Redis counter and sets its expiry atomically.',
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
        detail: 'The app container starts only after PostgreSQL and Redis pass their health checks. Its own check covers the app and PostgreSQL, so a Redis outage does not mark it unhealthy.',
      },
    ],
    roadmap: ['Kafka-based notification service', 'API gateway', 'Testcontainers tests', 'CI pipeline'],
    architectureId: 'smartdesk',
    stack: [
      { label: 'Backend', items: ['Java 21', 'Spring Boot 4', 'Spring Data JPA', 'Bean Validation'] },
      { label: 'Data', items: ['PostgreSQL 16', 'Flyway', 'Redis'] },
      { label: 'Infrastructure', items: ['Docker', 'Docker Compose'] },
    ],
    outcomes: [
      'Ticket-service API (create, list, get, status update) implemented and running in Docker Compose',
      'Repeat ticket reads served from Redis without hitting the database, verified through SQL logs',
      'Reads during a Redis outage: from a 500 error after 60 seconds to a 200 in about 1.2 seconds',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/Pratap-shiv/smartdesk', kind: 'github' }],
  },
]
