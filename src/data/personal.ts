import type { SocialLink, StatItem } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Sachin Kondawar',
  initials: 'SK',
  title: 'Full-Stack Developer | Java Developer | Software Engineer',
  rotatingRoles: ['Full-Stack Developer', 'Java Developer', 'Software Engineer'],
  tagline: 'Building Digital Experiences Through Code, Creativity & Innovation.',
  heroHeadline: 'Building Digital Experiences That Make an Impact.',
  heroDescription:
    'I build modern web applications and software solutions by combining problem-solving, creativity, and technology.',
  introduction:
    'I am a final-year Information Technology engineering student at Walchand College of Engineering, Sangli, passionate about building impactful software solutions. I enjoy developing full-stack applications, solving real-world problems, exploring modern technologies, and creating user-friendly digital experiences.',
  aboutDescription:
    "I'm Sachin Kondawar, an Information Technology engineering student at Walchand College of Engineering, Sangli. I enjoy transforming ideas into practical software solutions through full-stack development, modern technologies, and continuous learning.",
  email: 'kondawarsachin22@gmail.com',
  phone: '+91-9579373697',
  location: 'Sangli, Maharashtra, India',
  resumePath: '/resume/Sachin_Kondawar_Resume.pdf',
  resumeFileName: 'Sachin_Kondawar_Resume.pdf',
  /**
   * Optional profile photograph path inside /public/images/profile.jpg.
   * Leave as null until you place your photo in public/images/profile.jpg.
   */
  profileImageUrl: '/images/profile.jpg' as string | null,
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/sachinkondawar',
    url: 'https://github.com/sachinkondawar',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/sachin-kondawar',
    url: 'https://www.linkedin.com/in/sachin-kondawar/',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/kondawarsachin',
    url: 'https://leetcode.com/kondawarsachin',
  },
  {
    id: 'geeksforgeeks',
    label: 'GeeksforGeeks',
    handle: 'geeksforgeeks.org/user/sachinkondawar',
    url: 'https://www.geeksforgeeks.org/user/sachinkondawar/',
  },
];

export const VERIFIED_STATS: StatItem[] = [
  {
    label: 'B.Tech IT',
    value: '2024–2027',
    detail: 'Walchand College of Engineering, Sangli',
  },
  {
    label: 'Diploma IT',
    value: '2021–2024',
    detail: 'Government Polytechnic, Nanded',
  },
  {
    label: 'Diploma Score',
    value: '86.25%',
    detail: 'Information Technology',
  },
  {
    label: 'B.Tech CGPA',
    value: '7.7',
    detail: 'Current Academic Standing',
  },
];

export const DEVELOPMENT_INTERESTS = [
  'Full-Stack Web Engineering (MERN & Spring Boot)',
  'RESTful API Architecture & Role-Based Security',
  'Real-Time & Geo-Spatial Applications',
  'Container Security & Automated Vulnerability Analysis',
];

export const SOFT_SKILLS = ['Communication', 'Teamwork', 'Leadership', 'Event Management'];
