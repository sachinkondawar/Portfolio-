export type AnimationQuality = 'high' | 'balanced' | 'reduced';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'geeksforgeeks';
  label: string;
  handle: string;
  url: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'orange' | 'purple';
  skills: {
    name: string;
    tag: string;
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  techStack: string[];
  features: string[];
  /**
   * Optional GitHub repository URL.
   * Keep undefined until a real repository URL is provided.
   */
  githubUrl?: string;
  /**
   * Optional live deployment URL.
   * Rendered only when a verified live URL is configured.
   */
  liveUrl?: string;
  previewType: 'rentlyfy' | 'fuelfinder' | 'containershield';
  highlights: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  duration: string;
  type: 'Internship' | 'Leadership' | 'Technical Role';
  responsibilities: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  description: string;
  badge: string;
}
