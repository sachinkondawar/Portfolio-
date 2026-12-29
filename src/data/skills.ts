import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for backend logic, querying, and interactive frontends',
    accent: 'orange',
    skills: [
      { name: 'Java', tag: 'Core & Backend' },
      { name: 'SQL', tag: 'Relational Querying' },
      { name: 'JavaScript', tag: 'Full-Stack Web' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive, component-driven interfaces and modern styling',
    accent: 'purple',
    skills: [
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Responsive Layouts' },
      { name: 'React.js', tag: 'UI Architecture' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-side runtime, routing, and API integrations',
    accent: 'orange',
    skills: [
      { name: 'Node.js', tag: 'Runtime Environment' },
      { name: 'Express.js', tag: 'Server Framework' },
      { name: 'REST APIs', tag: 'Service Design' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured relational systems and cloud NoSQL persistence',
    accent: 'purple',
    skills: [
      { name: 'MySQL', tag: 'Relational RDBMS' },
      { name: 'Firebase', tag: 'Cloud Backend' },
      { name: 'MongoDB Atlas', tag: 'Document Store' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Version control, containers, workflow automation, and AI tooling',
    accent: 'orange',
    skills: [
      { name: 'GitHub', tag: 'Version Control' },
      { name: 'Docker', tag: 'Containerization' },
      { name: 'n8n', tag: 'Workflow Automation' },
      { name: 'AI Tools', tag: 'Developer Productivity' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational engineering principles behind scalable software',
    accent: 'purple',
    skills: [
      { name: 'Object-Oriented Programming', tag: 'Software Design' },
      { name: 'Operating Systems', tag: 'System Fundamentals' },
      { name: 'Computer Networks', tag: 'Protocols & Architecture' },
      { name: 'Database Management Systems', tag: 'Data Modeling' },
    ],
  },
];
