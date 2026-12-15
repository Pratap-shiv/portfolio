import { Container, Database, FlaskConical, Monitor, Server, Zap } from 'lucide-react'
import type { SkillCategory } from '@/types'

// Source: public/resume.pdf (Dec 2026) → Technical Skills. Each skill appears once; no proficiency ratings on purpose.
// PostgreSQL 16 is shown on the SmartDesk project, not as a separate skill.

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    name: 'Backend',
    icon: Server,
    tone: 'blue',
    skills: [
      'Java 17/21',
      'Spring Boot',
      'Spring MVC',
      'Spring Security (JWT)',
      'Spring Data JPA',
      'Hibernate',
      'Bean Validation',
      'Microservices',
      'REST API Design',
      'Swagger/OpenAPI',
      'OOP',
      'Design Patterns',
      'Multithreading',
    ],
  },
  {
    id: 'database',
    name: 'Database',
    icon: Database,
    tone: 'purple',
    skills: ['PostgreSQL', 'OracleDB', 'MySQL', 'MongoDB', 'Flyway'],
  },
  {
    id: 'caching',
    name: 'Caching',
    icon: Zap,
    tone: 'blue',
    skills: ['Redis', 'Spring Cache', 'TTL', 'Redis Lua Scripts'],
  },
  {
    id: 'frontend',
    name: 'Frontend',
    icon: Monitor,
    tone: 'purple',
    skills: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'jQuery', 'Thymeleaf'],
  },
  {
    id: 'testing',
    name: 'Testing & Quality',
    icon: FlaskConical,
    tone: 'blue',
    skills: ['JUnit 5', 'Mockito', 'Performance Profiling', 'Security Hardening'],
  },
  {
    id: 'devops',
    name: 'DevOps & Tools',
    icon: Container,
    tone: 'purple',
    skills: [
      'Docker',
      'Multi-stage Docker Builds',
      'Docker Compose',
      'Spring Boot Actuator',
      'Linux',
      'Tomcat',
      'Apache HTTP Server',
      'Log4j/SLF4J',
      'Git',
      'SVN',
      'Maven',
      'Postman',
      'Agile/Scrum',
    ],
  },
]
