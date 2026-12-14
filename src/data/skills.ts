import { Container, Database, FlaskConical, Monitor, Server, Zap } from 'lucide-react'
import type { SkillCategory } from '@/types'

// Source: public/resume.pdf → Technical Skills. No proficiency ratings on purpose.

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
      'Spring Security',
      'Spring Data JPA',
      'Hibernate',
      'Microservices',
      'REST APIs',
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
    skills: ['Redis', 'Spring Cache', 'TTL'],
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
    name: 'Testing',
    icon: FlaskConical,
    tone: 'blue',
    skills: ['JUnit 5', 'Mockito', 'Performance Profiling', 'Security Hardening'],
  },
  {
    id: 'devops',
    name: 'DevOps',
    icon: Container,
    tone: 'purple',
    skills: ['Docker', 'Docker Compose', 'Maven', 'Git', 'SVN', 'Spring Boot Actuator'],
  },
]
