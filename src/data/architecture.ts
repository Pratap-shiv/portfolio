import {
  Boxes,
  Database,
  Layers,
  Leaf,
  ShieldCheck,
  Smartphone,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react'
import { JavaMark } from '@/components/icons/JavaMark'
import type { ArchitectureCase } from '@/types'

// Source: public/resume.pdf (Dec 2026). Highlights = built and running; roadmap = planned only.

export const architectureCases: ArchitectureCase[] = [
  {
    id: 'mi-census',
    name: 'MI-Census',
    context: 'Government field data collection platform',
    role: 'Backend owner',
    period: 'Mar 2024 – Present',
    organisation: 'Velocis System Pvt. Ltd.',
    status: { label: 'In production', kind: 'production' },
    summary:
      'Backend and Swagger-documented REST APIs consumed by the field data-collection Android app, serving 50,000+ users and replacing paper-based census collection.',
    flow: [
      {
        node: { id: 'field-users', label: 'Field App', detail: 'Android · 50,000+ users', icon: Smartphone },
        linkLabel: 'AES + SSL',
      },
      { node: { id: 'rest-api', label: 'Secure REST APIs', detail: 'Swagger / OpenAPI', icon: ShieldCheck } },
      { node: { id: 'spring-boot', label: 'Spring Boot', detail: 'Tomcat on Linux', icon: Leaf } },
      { node: { id: 'hibernate', label: 'Hibernate', detail: 'Tuned fetch strategies', icon: Layers } },
      { node: { id: 'database', label: 'Database', detail: 'Indexed for growth', icon: Database } },
    ],
    highlights: [
      {
        id: 'swagger',
        label: 'Swagger/OpenAPI',
        detail: 'The REST APIs consumed by the field data-collection app are documented with Swagger/OpenAPI.',
        nodes: ['field-users', 'rest-api'],
      },
      {
        id: 'aes',
        label: 'AES encryption',
        detail: 'Data travelling between the mobile clients and the server is AES-encrypted.',
        nodes: ['field-users', 'rest-api'],
      },
      {
        id: 'ssl',
        label: 'SSL',
        detail: 'All client–server traffic runs over SSL. Together with AES, this kept the platform at zero security incidents post-launch.',
        nodes: ['field-users', 'rest-api'],
      },
      {
        id: 'indexing',
        label: 'Database indexing',
        detail: 'Indexes tuned so performance held as record volume grew, with no additional infrastructure.',
        nodes: ['database'],
      },
      {
        id: 'fetch',
        label: 'Hibernate fetch optimization',
        detail: 'Fetch strategies optimized to keep queries efficient as data grew.',
        nodes: ['hibernate'],
      },
      {
        id: 'deployment',
        label: 'Tomcat + Apache on Linux',
        detail: 'Deployed on Apache Tomcat with Apache HTTP Server on Linux.',
        nodes: ['spring-boot'],
      },
    ],
    outcomes: [
      'Submission turnaround cut from days to real time',
      'Serving 50,000+ users through the field data-collection app',
      'Zero security incidents post-launch',
    ],
  },
  {
    id: 'itms',
    name: 'ITMS',
    context: 'Integrated Terminal Management System for CONCOR',
    role: 'Junior Software Engineer',
    period: 'Aug 2022 – Mar 2024',
    organisation: 'Velocis System Pvt. Ltd.',
    status: { label: 'In production', kind: 'production' },
    summary:
      "Spring microservices on OracleDB, built as part of a 15-engineer team, powering container terminal workflows for CONCOR, one of India's largest government rail freight operators.",
    flow: [
      { node: { id: 'microservices', label: 'Spring Microservices', detail: 'Backend services', icon: Boxes } },
      { node: { id: 'oracle', label: 'OracleDB', detail: 'System of record', icon: Database } },
      { node: { id: 'workflows', label: 'Terminal Management Workflows', detail: 'Container terminal operations', icon: Workflow } },
    ],
    highlights: [
      {
        id: 'spring-security',
        label: 'Spring Security',
        detail: "Spring Security with strong authentication, which passed CONCOR's production security review on first submission.",
        nodes: ['microservices'],
      },
      {
        id: 'tls',
        label: 'SSL/TLS',
        detail: 'Service traffic secured with SSL/TLS.',
        nodes: ['microservices'],
      },
      {
        id: 'profiling',
        label: 'Performance profiling',
        detail: 'Targeted profiling found and removed processing bottlenecks, reducing delays in daily terminal operations.',
        nodes: ['microservices', 'workflows'],
      },
      {
        id: 'deployment',
        label: 'Production deployment',
        detail: 'Owned end-to-end deployment: environment configuration, stakeholder coordination and go-live with zero downtime.',
        nodes: ['microservices', 'oracle', 'workflows'],
      },
    ],
    outcomes: [
      'Page load times cut from 30 seconds to 2–3 seconds on the live platform (jQuery, TypeScript, Thymeleaf refactor)',
      "Passed CONCOR's production security review on first submission",
      'Zero-downtime go-live',
    ],
  },
  {
    id: 'smartdesk',
    name: 'SmartDesk',
    context: 'Open-source support ticket platform',
    role: 'Personal project',
    period: 'Dec 2026 – Present',
    organisation: 'Open source',
    status: { label: 'In development', kind: 'development' },
    summary:
      'A ticket-service REST API (create, list, get, status update) built to production standards, running as a Docker Compose stack with PostgreSQL and Redis.',
    flow: [
      { node: { id: 'api', label: 'REST API', detail: 'Ticket endpoints', icon: Webhook } },
      {
        node: { id: 'spring', label: 'Spring Boot', detail: 'Java 21 · Spring Boot 4', icon: JavaMark },
        branch: { node: { id: 'redis', label: 'Redis', detail: 'Cache · Rate limit', icon: Zap }, linkLabel: 'cached reads' },
      },
      { node: { id: 'postgres', label: 'PostgreSQL', detail: 'v16 · Flyway schema', icon: Database } },
    ],
    highlights: [
      {
        id: 'java21',
        label: 'Java 21',
        detail: 'Built on Java 21, with record DTOs and Bean Validation.',
        nodes: ['spring'],
      },
      {
        id: 'boot4',
        label: 'Spring Boot 4',
        detail: 'Spring Boot 4 REST API returning RFC 9457 ProblemDetail error responses.',
        nodes: ['api', 'spring'],
      },
      {
        id: 'flyway',
        label: 'Flyway',
        detail: 'The schema is owned by Flyway migrations; Hibernate runs in validate-only mode.',
        nodes: ['postgres'],
      },
      {
        id: 'redis-cache',
        label: 'Redis caching',
        detail: 'Ticket reads are cached with Spring Cache, a JSON serializer and a 10-minute TTL, and refreshed when a ticket changes status. SQL logs confirm repeat reads are served from Redis without hitting the database.',
        nodes: ['spring', 'redis'],
      },
      {
        id: 'redis-fallback',
        label: 'Redis fallback',
        detail: 'With 1-second timeouts and a cache error handler, reads fall back to PostgreSQL when Redis is down.',
        nodes: ['spring', 'redis', 'postgres'],
      },
      {
        id: 'rate-limit',
        label: 'Rate limiting',
        detail: 'Each IP can create 5 tickets per minute, then gets HTTP 429. A Lua script keeps the Redis counter and its expiry atomic.',
        nodes: ['api', 'spring', 'redis'],
      },
      {
        id: 'compose',
        label: 'Docker Compose',
        detail: 'Multi-stage Dockerfile (cached dependency layer, JRE Alpine runtime, non-root user) and a Compose stack, with secrets kept in a git-ignored .env.',
        nodes: ['spring', 'postgres', 'redis'],
      },
      {
        id: 'health',
        label: 'Health checks',
        detail: 'The app container starts only after PostgreSQL and Redis pass their health checks. Its own check ignores Redis, so a Redis outage does not mark it unhealthy.',
        nodes: ['spring', 'postgres', 'redis'],
      },
    ],
    outcomes: [
      'Repeat ticket reads served from Redis without hitting the database, verified through SQL logs',
      'Reads during a Redis outage: from a 500 error after 60 seconds to a 200 in about 1.2 seconds',
    ],
    roadmap: ['Kafka-based notification service', 'API gateway', 'Testcontainers tests', 'CI pipeline'],
    link: { label: 'View on GitHub', href: 'https://github.com/Pratap-shiv/smartdesk' },
  },
]
