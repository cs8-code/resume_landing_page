import type { NavItem, Project, Technology, HeroContent, ProjectsContent, ContactContent, FooterContent } from '../types';
import { TECHNOLOGIES_SHARED } from './shared';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const TECHNOLOGIES: Technology[] = [...TECHNOLOGIES_SHARED];

export const PROJECTS: Project[] = [
  {
    id: 'battlechess',
    title: 'Phosphene - 3D Battle Chess',
    status: 'In Development',
    description: 'A 3D chess game in which two factions of living light fight on a floating board. Each of the twelve creatures has its own way of moving and capturing. Play against the computer on three difficulty levels or against a friend on the same screen, right in the browser with mouse, touch or keyboard.',
    technologies: ['Godot 4', 'GDScript'],
    external: 'https://battlechess-game.vercel.app/',
    icon: 'code',
    image: '/project_images/battlechess.png',
    featured: true,
    imagePosition: 'right',
  },
  {
    id: 'hektor',
    title: 'Hektor - Recruitmentent Agency',
    status: 'In Development',
    description: 'A digital platform that connects subcontractors and construction supervisors — matching expertise with projects and enabling collaboration across the industry.',
    technologies: ['React', 'TypeScript', 'Supabase (PostgreSQL)', 'Tailwind CSS'],
    external: 'https://personalagentur-hektor.vercel.app',
    icon: 'smartphone',
    image: '/project_images/hektor_screenshot.png',
    featured: true,
    imagePosition: 'right',
  },
    {
    id: 'lingolive-ai',
    title: 'lingolive - AI Powered Language Learning Platform',
    status: 'In Development',
    description: 'An innovative platform that leverages AI to create personalized language learning programs. With interactive exercises, real-time feedback, and adaptive learning paths, Lingolive offers an immersive learning experience for all language levels.',
    technologies: [],
    external: 'https://lingolive-ai.vercel.app/',
    icon: 'smartphone',
    image: '/project_images/lingolive.png',
    featured: true,
    imagePosition: 'right',
  },
  {
    id: 'dashboard',
    title: 'Business Management Dashboard',
    status: 'Deployed',
    description: 'A cross-platform desktop application for service-based businesses to manage daily operations, client relationships, and team scheduling.\n\n' + 
                'Key Features:\n' + 
                '- Kanban-style task board with drag-and-drop functionality\n' +
                '- Client management with full CRUD operations\n' +
                ' - Team availability scheduling and assignment tracking\n' +
                ' - Interactive dashboard with real-time metrics and weekly calendar view\n' +
                ' - One-click task status updates throughout the application',
    technologies: [],
    github: 'https://github.com/cs8-code/greenbros_dashboard_app.git',
    external: 'https://greenbros-dashboard-app.vercel.app/',
    icon: 'code',
    image: '/project_images/dashboard_app.PNG',
    featured: false,
    imagePosition: 'right',
  },
  {
    id: 'greenbros',
    title: 'Gardening Service Website',
    status: 'Completed',
    description: 'A professional website for a local gardening and landscaping company, showcasing their services in garden maintenance, tree care, and landscape design. Features include service portfolios, seasonal offerings, and an integrated contact system for quotes and consultations.',
    technologies: [],
    github: 'https://github.com/cs8-code/thegreenbros.git',
    icon: 'palette',
    image: '/project_images/greenbros_screenshot.png',
    featured: false,
    imagePosition: 'right',
  },
  {
    id: 'spaceheroes',
    title: 'Clearing Out Services Website',
    status: 'Deployed',
    description: 'A modern website for a local clearing out service, featuring service descriptions, customer testimonials, and a contact form for inquiries and quotes.',
    technologies: [],
    external: 'https://cs8-code.github.io/spaceheroes/',
    icon: 'palette',
    image: '/project_images/spaceheroes_screenshot.png',
    featured: false,
    imagePosition: 'right',
  }
];

// Re-export SOCIAL_LINKS from shared
export { SOCIAL_LINKS } from './shared';

// Re-export shared constants
export { CONTACT_EMAIL, SITE_TITLE, AUTHOR_NAME } from './shared';

export const HERO_CONTENT: HeroContent = {
  greeting: "Hi, I am a freelance",
  tagline: "I build modern web and desktop applications.",
  description: "Transforming ideas into smart, functional web or desktop applications. I combine technical expertise with creative problem-solving to deliver exceptional digital products.",
  aitagline: "Building Smarter with AI",
  aidescription: "I use and integrate modern AI tools, frameworks and APIs to accelerate development, optimize and set up automated workflows, so that projects get built faster and with higher quality.",
  aicaption: "Smarter code, better results"
};

export const PROJECTS_CONTENT: ProjectsContent = {
  title: "Recent Projects",
  subtitle: ""
};

export const CONTACT_CONTENT: ContactContent = {
  subtitle: "Get In Touch",
  email: "cs8.code@gmail.com",
  emailLabel: "Say Hello"
};

export const FOOTER_CONTENT: FooterContent = {
  copyright: "© 2025 codecs8. All rights reserved.",
  builtWith: "Built with React & Tailwind CSS"
};
