import type { AchievementItem, EducationItem } from '../types/portfolio';

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-wce',
    institution: 'Walchand College of Engineering, Sangli',
    degree: 'B.Tech in Information Technology',
    duration: '2024–2027',
    scoreLabel: 'CGPA',
    scoreValue: '7.7',
    location: 'Sangli, Maharashtra',
  },
  {
    id: 'diploma-gpn',
    institution: 'Government Polytechnic, Nanded',
    degree: 'Diploma in Information Technology',
    duration: '2021–2024',
    scoreLabel: 'Percentage',
    scoreValue: '86.25%',
    location: 'Nanded, Maharashtra',
  },
  {
    id: 'ssc-nanded',
    institution: 'Milind Vidhyalay, KWD, Nanded',
    degree: 'Class X (SSC)',
    duration: '2020–2021',
    scoreLabel: 'Percentage',
    scoreValue: '82.80%',
    location: 'Nanded, Maharashtra',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'industrial-project-exhibition',
    title: 'Second Rank — Industrial Project Exhibition',
    context: 'Government Polytechnic, Nanded',
    description:
      'Secured 2nd Rank among 50+ teams in the Industrial Project Exhibition at Government Polytechnic, Nanded, for developing an innovative technical project.',
    badge: '2nd Rank / 50+ Teams',
  },
  {
    id: 'techfusion-sait',
    title: 'TechFusion — Event Organization',
    context: 'SAIT, Walchand College of Engineering, Sangli',
    description:
      'Organized and managed the TechFusion event at SAIT, demonstrating leadership, planning, and event management skills.',
    badge: 'Leadership & Execution',
  },
];
