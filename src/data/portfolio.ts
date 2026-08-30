import type { ReactNode } from 'react';

/* ========================================
   PROJECTS DATA
   ======================================== */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  category: string;
  image: string;
  github?: string;
  liveDemo?: string;
  challenges?: string;
  results?: string;
  architecture?: string;
  featured: boolean;
  gallery?: string[];
}

export const projects: Project[] = [
  {
    id: 'gezenti',
    title: 'GEZENTI',
    subtitle: 'Geospatial Travel & Route Planning Platform',
    description: 'A location-based web application for travel route planning with interactive maps, spatial search, and POI visualization. Built with .NET/C# backend, React frontend, and PostGIS spatial database.',
    problem: 'Traditional travel planning tools lack integrated spatial analysis capabilities. Users cannot efficiently discover and plan routes between points of interest using geospatial queries and interactive map-based exploration.',
    solution: 'Developed a full-stack geospatial application that combines interactive map visualization with spatial database queries. Users can search locations, explore POIs, plan routes, and visualize spatial data through a modern web interface powered by OpenLayers and GeoServer.',
    keyFeatures: [
      'Interactive map interface with OpenLayers integration',
      'Spatial database with PostGIS for location-based queries',
      'GeoServer for geospatial data serving and WMS/WFS layers',
      'QGIS for spatial data preparation and cartographic design',
      'POI discovery with proximity-based search',
      'Route planning with geospatial visualization',
      'Full-stack architecture with .NET backend and React frontend',
    ],
    technologies: ['.NET', 'C#', 'React', 'PostgreSQL', 'PostGIS', 'OpenLayers', 'GeoServer', 'QGIS'],
    category: 'Geospatial / GIS',
    image: '/images/gezenti.png',
    github: 'https://github.com/elanurleylek',
    architecture: 'React frontend communicates with .NET/C# REST API backend. PostgreSQL with PostGIS extension handles spatial data storage and queries. GeoServer serves map layers via WMS/WFS protocols. OpenLayers renders interactive maps on the client side.',
    challenges: 'Implementing efficient spatial queries for proximity-based search across large datasets. Integrating multiple geospatial technologies (PostGIS, GeoServer, OpenLayers) into a cohesive full-stack architecture.',
    results: 'Successfully delivered a working geospatial application demonstrating proficiency in spatial databases, map visualization, and full-stack development with location-based services.',
    featured: true,
  },
  {
    id: 'fatigue-detection',
    title: 'Driver Fatigue Detection',
    subtitle: 'Real-Time Mobile Fatigue Monitoring System',
    description: 'A Flutter-based mobile application that uses real-time image processing to detect driver fatigue through face analysis, eye blink detection, and yawning recognition with voice alerts and location tracking.',
    problem: 'Drowsy driving is a leading cause of traffic accidents. Drivers often lack real-time feedback about their fatigue levels, and existing solutions are either expensive hardware-based systems or inaccurate software solutions.',
    solution: 'Built a mobile application using Flutter and Google ML Kit that performs real-time facial analysis to detect fatigue indicators such as eye closure frequency, yawning, and head position changes. The app provides voice alerts and tracks driving sessions with location data stored in Firebase.',
    keyFeatures: [
      'Real-time face detection and fatigue analysis via Google ML Kit',
      'Eye blink frequency monitoring and drowsiness scoring',
      'Yawning detection through facial landmark analysis',
      'Voice alerts for immediate driver notification',
      'GPS location tracking with Geolocator integration',
      'Firebase Firestore for driving session data management',
      'Dashboard with driving statistics and fatigue history',
      'Map view with route visualization',
    ],
    technologies: ['Flutter', 'Dart', 'Google ML Kit', 'Firebase Firestore', 'Geolocator', 'Camera'],
    category: 'Mobile / AI',
    image: '/images/fatigue-detection.png',
    github: 'https://github.com/elanurleylek',
    challenges: 'Achieving real-time face detection performance on mobile devices while maintaining battery efficiency. Calibrating fatigue detection thresholds to minimize false positives and negatives.',
    results: 'Developed a functional prototype that accurately detects fatigue indicators in real-time, demonstrating mobile AI capabilities with practical safety applications.',
    featured: true,
  },
  {
    id: 'robosphere',
    title: 'Robosphere',
    subtitle: 'Interactive Robotics Education Platform',
    description: 'A web and mobile-compatible educational platform featuring 3D robot simulations, AI chatbot, and interactive learning experiences for robotics education.',
    problem: 'Robotics education often lacks interactive and accessible tools. Students need hands-on experience with robot manipulation, but physical robots are expensive and not always available for individual practice.',
    solution: 'Created an interactive web platform with Three.js-powered 3D robot arm simulation, AI chatbot for learning assistance, and modern UI. Used Capacitor.js to convert the web app into a cross-platform mobile application.',
    keyFeatures: [
      'Interactive 3D robot arm simulation with Three.js',
      'AI-powered chatbot for robotics education assistance',
      'Modern responsive UI with Shadcn/UI components',
      'Web-to-mobile conversion using Capacitor.js',
      'Real-time 3D manipulation and visualization',
      'Educational content and interactive tutorials',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Shadcn/UI', 'Capacitor.js'],
    category: '3D / Education',
    image: '/images/robosphere.png',
    github: 'https://github.com/elanurleylek',
    featured: true,
    gallery: [
      '/images/robosphere-3d.png',
      '/images/robosphere-projects.png',
      '/images/robosphere-chatbot.png',
      '/images/robosphere-mobile-home.png',
      '/images/robosphere-mobile-menu.png',
    ],
  },
  {
    id: 'spring-fullstack',
    title: 'Full-Stack Web Application',
    subtitle: 'Enterprise Web Application with Spring Boot & React',
    description: 'A full-stack web application built with Java Spring Boot backend and React frontend, featuring RESTful APIs, PostgreSQL database integration, and a user-friendly interface.',
    problem: 'Building scalable enterprise applications requires a well-structured architecture that separates concerns between frontend presentation and backend business logic while maintaining clean API contracts.',
    solution: 'Implemented a full-stack application with Spring Boot providing RESTful API endpoints, PostgreSQL for data persistence, and React for an interactive frontend. Followed clean architecture principles with proper separation of concerns.',
    keyFeatures: [
      'RESTful API design with Spring Boot',
      'PostgreSQL database integration with JPA/Hibernate',
      'React frontend with modern component architecture',
      'Clean backend architecture with service and repository layers',
      'Responsive and user-friendly interface',
      'CRUD operations with validation',
    ],
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'REST API'],
    category: 'Full-Stack',
    image: '/images/springboot.jpg',
    github: 'https://github.com/elanurleylek',
    featured: true,
  },
  {
    id: 'techemmi',
    title: 'TechEmmi',
    subtitle: 'Blog Platform with Node.js & MongoDB',
    description: 'A Node.js-based blog platform where users can create, manage, and share blog posts. Served as Scrum Master during the development process.',
    problem: 'Teams need a platform to share technical knowledge and blog posts, while also practicing Agile development methodologies in a real project setting.',
    solution: 'Developed a full-featured blog platform using Node.js and Express.js with MongoDB for data storage. Led the team as Scrum Master, managing sprints and coordinating frontend, backend, and database workstreams.',
    keyFeatures: [
      'Blog post creation, editing, and management',
      'User authentication and authorization',
      'EJS-based server-side rendering',
      'MongoDB database integration',
      'Scrum Master role — sprint planning and team coordination',
      'Agile development methodology in practice',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    category: 'Web Development',
    image: '/images/techemmi.jpg',
    github: 'https://github.com/elanurleylek',
    featured: false,
  },
];

/* ========================================
   EXPERIENCE DATA
   ======================================== */

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: 'work' | 'volunteer' | 'program';
  highlights: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'halkbank',
    company: 'HALKBANK',
    role: 'Business Analysis / Software Intern',
    period: 'Feb 2026 — Jun 2026',
    location: 'Istanbul, Turkey',
    type: 'work',
    highlights: [
      'Supported SDLC processes including analysis, development, testing, and deployment phases',
      'Contributed to requirement analysis and documentation workflows',
      'Analyzed business processes modeled with BPMN 2.0 and examined process flows',
      'Performed REST API testing with Swagger for service validation',
      'Supported Windows 11 compatibility and functional testing efforts',
      'Participated in bug tracking, test reporting, and quality assurance processes',
      'Engaged in Agile/Scrum team meetings and sprint cycles with cross-functional teams',
    ],
    technologies: ['SDLC', 'BPMN 2.0', 'Swagger', 'REST API', 'Agile/Scrum', 'QA Testing'],
  },
  {
    id: 'basarsoft',
    company: 'BAŞARSOFT',
    role: 'Business Analyst Intern',
    period: 'Aug 2025 — Sep 2025',
    location: 'Ankara, Turkey',
    type: 'work',
    highlights: [
      'Managed and analyzed spatial data using PostgreSQL and PostGIS in GIS projects',
      'Contributed to developing interactive map-based web applications with OpenLayers',
      'Designed UI interfaces for spatial data visualization using React',
    ],
    technologies: ['GIS', 'PostgreSQL', 'PostGIS', 'OpenLayers', 'React', 'Spatial Data'],
  },
  {
    id: 'kolaysoft',
    company: 'KOLAYSOFT',
    role: 'Software Intern',
    period: 'Sep 2024 — Nov 2024',
    location: 'Ankara, Turkey (Remote)',
    type: 'work',
    highlights: [
      'Actively developed full-stack web applications using React and Spring Boot',
      'Designed RESTful APIs and integrated PostgreSQL databases',
      'Built user-friendly interfaces and scalable backend services',
    ],
    technologies: ['React', 'Spring Boot', 'REST API', 'PostgreSQL', 'Full-Stack'],
  },
  {
    id: 'code23',
    company: 'CODE23 FIRAT',
    role: 'Mobile Application Developer',
    period: 'Jan 2024 — Apr 2024',
    location: 'Elazığ, Turkey (Hybrid)',
    type: 'program',
    highlights: [
      'Developed mobile applications with cross-platform frameworks',
      'Built mobile apps using Flutter and React Native',
      'Designed mobile UI prototypes and interfaces with Figma',
    ],
    technologies: ['Flutter', 'React Native', 'Figma', 'Mobile UI', 'Prototyping'],
  },
  {
    id: 't3ai',
    company: 'T3 AI (T3 Foundation & Baykar)',
    role: 'Volunteer Researcher',
    period: 'Sep 2024 — Jan 2026',
    location: 'Turkey',
    type: 'volunteer',
    highlights: [
      'Contributed to R&D efforts for developing Turkish open-source Large Language Models (LLM)',
      'Participated in data preparation and dataset curation processes',
      'Evaluated model outputs and contributed to model improvement cycles',
    ],
    technologies: ['LLM', 'NLP', 'Data Preparation', 'Model Evaluation', 'AI Research'],
  },
];

/* ========================================
   SKILLS DATA
   ======================================== */

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    icon: 'code',
    skills: ['JavaScript', 'TypeScript', 'Java', 'C#', 'Dart', 'Python', 'SQL'],
  },
  {
    name: 'Frontend',
    icon: 'layout',
    skills: ['React', 'Flutter', 'React Native', 'Tailwind CSS'],
  },
  {
    name: 'Backend',
    icon: 'server',
    skills: ['Spring Boot', 'Node.js', '.NET'],
  },
  {
    name: 'Database & GIS',
    icon: 'database',
    skills: ['PostgreSQL', 'PostGIS', 'MongoDB', 'OpenLayers', 'GeoServer', 'QGIS'],
  },
  {
    name: 'AI / Computer Vision',
    icon: 'brain',
    skills: ['YOLOv8', 'Google ML Kit', 'OpenCV'],
  },
  {
    name: 'Tools',
    icon: 'wrench',
    skills: ['Git', 'Docker', 'Firebase', 'Figma'],
  },
];

/* ========================================
   CERTIFICATIONS DATA
   ======================================== */

export interface Certification {
  name: string;
  category: string;
}

export const certifications: Certification[] = [
  { name: 'IBM Cybersecurity Fundamentals', category: 'Cybersecurity' },
  { name: 'IBM & Kodluyoruz CyberStart', category: 'Cybersecurity' },
  { name: 'Turkcell — Siber Güvenliğe Giriş', category: 'Cybersecurity' },
  { name: 'Web Programlama 101/201/301', category: 'Web & System' },
  { name: 'Linux 101', category: 'Web & System' },
  { name: 'Blockchain Basics', category: 'Blockchain' },
  { name: 'Yazılımcılar için İngilizce', category: 'Professional' },
  { name: 'BTK A2 İngilizce', category: 'Professional' },
  { name: 'IBM Professional Skills', category: 'Professional' },
];

/* ========================================
   BUSINESS ANALYSIS SKILLS
   ======================================== */

export interface BusinessSkill {
  name: string;
  icon: string;
}

export const businessSkills: BusinessSkill[] = [
  { name: 'Requirement Analysis', icon: 'clipboard-list' },
  { name: 'Business Process Analysis', icon: 'git-branch' },
  { name: 'BPMN 2.0', icon: 'workflow' },
  { name: 'SDLC', icon: 'repeat' },
  { name: 'Agile / Scrum', icon: 'kanban' },
  { name: 'API Testing', icon: 'test-tube' },
  { name: 'Functional Testing', icon: 'check-circle' },
];

/* ========================================
   NAV LINKS
   ======================================== */

export interface NavLink {
  label: string;
  href: string;
  icon?: ReactNode;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
