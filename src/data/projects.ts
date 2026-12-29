import type { ProjectItem } from '../types/portfolio';

/**
 * Project Showcase Data
 * Note: Replace `githubUrl` and `liveUrl` with your verified URLs when ready.
 * Leave `liveUrl` undefined until deployed; the UI will only render Live Demo
 * buttons when an actual URL is provided.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'rentlyfy',
    number: '01',
    title: 'Rentlyfy',
    category: 'Resource Renting Platform',
    duration: 'August 2025 – December 2025',
    description:
      'Developed a full-stack MERN-based rental marketplace that enables users to list, discover, and rent resources with secure authentication, booking management, and dynamic pricing.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Google Maps API',
      'Razorpay',
      'Socket.io',
      'JWT',
      'Cloudinary',
    ],
    features: [
      'Resource listing and discovery',
      'Secure authentication with JWT and Role-Based Access Control (RBAC)',
      'Booking management and dynamic pricing',
      'Razorpay payment gateway integration with server-side HMAC-SHA256 signature verification',
      'Real-time peer-to-peer messaging and notifications using Socket.io',
      'MongoDB data persistence and Cloudinary media storage',
      'Admin dashboard for inventory, bookings, and revenue management',
    ],
    highlights: [
      { label: 'Payments', value: 'Razorpay + HMAC-SHA256' },
      { label: 'Realtime', value: 'Socket.io P2P Chat' },
      { label: 'Security', value: 'JWT + RBAC' },
    ],
    previewType: 'rentlyfy',
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: 'fuel-finder',
    number: '02',
    title: 'Fuel Finder',
    category: 'GPS-Based Fuel Station Discovery Platform',
    duration: 'January 2025 – June 2025',
    description:
      'Developed a fuel finder web application that helps users discover nearby fuel stations, explore interactive maps, filter stations, and compare fuel prices.',
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Google Maps API',
      'Leaflet',
      'JWT',
    ],
    features: [
      'GPS-based fuel station discovery and interactive map exploration',
      'Fuel station filtering and fuel price comparison',
      'Station availability information, user favorites, reviews, and issue reporting',
      'Node.js and Express.js RESTful APIs with MongoDB persistence',
      'Google Maps and Leaflet integration',
      'JWT authentication, Role-Based Access Control, and admin operations',
    ],
    highlights: [
      { label: 'Mapping', value: 'Google Maps + Leaflet' },
      { label: 'Discovery', value: 'GPS + Price Compare' },
      { label: 'Access', value: 'JWT + Admin Ops' },
    ],
    previewType: 'fuelfinder',
    githubUrl: undefined,
    liveUrl: undefined,
  },
  {
    id: 'containershield',
    number: '03',
    title: 'ContainerShield',
    category: 'Docker Image Security Platform',
    duration: 'July 2026 – October 2026',
    description:
      'Developed a full-stack Docker security platform integrating container image vulnerability scanning and Static Application Security Testing to help identify security risks.',
    techStack: [
      'Java',
      'Spring Boot',
      'React.js',
      'PostgreSQL',
      'Docker',
      'Trivy',
      'Semgrep',
      'Ollama',
    ],
    features: [
      'Automated Docker image vulnerability scanning using Trivy',
      'Static Application Security Testing (SAST) using Semgrep',
      'Manifest-based dependency vulnerability analysis using pom.xml for direct dependencies',
      'Ollama-powered AI assistant for security analysis and remediation guidance',
      'RESTful APIs and PostgreSQL-based scan history management',
      'Severity-based vulnerability classification and centralized security assessment dashboard',
    ],
    highlights: [
      { label: 'Scanners', value: 'Trivy + Semgrep' },
      { label: 'AI Engine', value: 'Ollama Remediation' },
      { label: 'Storage', value: 'PostgreSQL History' },
    ],
    previewType: 'containershield',
    githubUrl: undefined,
    liveUrl: undefined,
  },
];
