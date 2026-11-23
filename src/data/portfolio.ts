import type { ReactNode } from 'react';

/**
 * Resolves static asset paths robustly across local dev, preview, and GitHub Pages deployments.
 */
export function getAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  // 1. Check if running in browser and URL contains a repo subfolder (e.g. GitHub Pages: /portfolio)
  if (typeof window !== 'undefined' && window.location) {
    const pathname = window.location.pathname;
    if (pathname.includes('/portfolio')) {
      return `/portfolio/${cleanPath}`;
    }
  }

  // 2. Vite base URL resolution
  const envBase = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
  if (envBase && envBase !== './' && envBase !== '.') {
    return envBase.endsWith('/') ? `${envBase}${cleanPath}` : `${envBase}/${cleanPath}`;
  }

  // 3. Fallback for root / dev
  return `/${cleanPath}`;
}

/**
 * Returns candidate URLs to try in sequence for images to prevent 404s in any environment
 */
export function getAssetFallbacks(path: string): string[] {
  if (!path) return [];
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return [path];
  }
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const list = [
    getAssetUrl(cleanPath),
    `/portfolio/${cleanPath}`,
    `/${cleanPath}`,
    `./${cleanPath}`,
  ];
  return Array.from(new Set(list));
}

/* ========================================
   PROJECTS DATA
   ======================================== */

export interface Project {
  id: string;
  title: string;
  subtitle: {
    en: string;
    tr: string;
  };
  description: {
    en: string;
    tr: string;
  };
  problem: {
    en: string;
    tr: string;
  };
  solution: {
    en: string;
    tr: string;
  };
  keyFeatures: {
    en: string[];
    tr: string[];
  };
  technologies: string[];
  category: {
    en: string;
    tr: string;
  };
  image: string;
  github?: string;
  liveDemo?: string;
  challenges?: {
    en: string;
    tr: string;
  };
  results?: {
    en: string;
    tr: string;
  };
  architecture?: {
    en: string;
    tr: string;
  };
  featured: boolean;
  gallery?: string[];
}

export const projects: Project[] = [
  {
    id: 'gezenti',
    title: 'GEZENTI',
    subtitle: {
      en: 'Geospatial Travel & Route Planning Platform',
      tr: 'Konumsal Rota Planlama ve Seyahat Keşif Platformu',
    },
    description: {
      en: 'A location-based web application for travel route planning with interactive maps, spatial search, and POI visualization. Built with .NET/C# backend, React frontend, and PostGIS spatial database.',
      tr: 'İnteraktif haritalar, konumsal arama ve ilgi noktası (POI) görselleştirmesi sunan rota planlama platformu. .NET/C# backend mimarisi, React arayüzü ve PostGIS konumsal veritabanı ile geliştirildi.',
    },
    problem: {
      en: 'Traditional travel planning tools lack integrated spatial analysis capabilities. Users cannot efficiently discover and plan routes between points of interest using geospatial queries and interactive map-based exploration.',
      tr: 'Geleneksel seyahat araçları konumsal analiz imkanlarından yoksundur. Kullanıcılar ilgi çekici mekanlar arasında konumsal sorgularla optimize edilmiş rota planlamasını interaktif harita üzerinden verimli şekilde gerçekleştirememektedir.',
    },
    solution: {
      en: 'Developed a full-stack geospatial application combining interactive map visualization with spatial database queries. Powered by OpenLayers, GeoServer, and PostGIS for real-time spatial calculations.',
      tr: 'İnteraktif harita görselleştirmesini konumsal veritabanı sorgularıyla birleştiren full-stack bir CBS (GIS) uygulaması geliştirildi. OpenLayers, GeoServer ve PostGIS entegrasyonuyla gerçek zamanlı coğrafi veri işleme sağlandı.',
    },
    keyFeatures: {
      en: [
        'Interactive map interface with OpenLayers integration',
        'Spatial database queries with PostgreSQL and PostGIS',
        'GeoServer integration for WMS/WFS map layer publishing',
        'QGIS workflow for spatial data curation and cartographic styling',
        'POI discovery with spatial proximity and buffer analysis',
        'Full-stack architecture with .NET REST API and React',
      ],
      tr: [
        'OpenLayers entegrasyonlu interaktif harita arayüzü',
        'PostgreSQL ve PostGIS ile yüksek performanslı konumsal sorgular',
        'WMS/WFS harita katmanları sunumu için GeoServer entegrasyonu',
        'QGIS ile coğrafi veri hazırlığı ve katman optimizasyonu',
        'Yakınlık analizi ile POI (İlgi Noktası) keşfi ve filtreleme',
        '.NET REST API ve React ile uçtan uca full-stack mimari',
      ],
    },
    technologies: ['C#', '.NET', 'React', 'PostgreSQL', 'PostGIS', 'OpenLayers', 'GeoServer', 'QGIS', 'REST API'],
    category: {
      en: 'Geospatial / GIS',
      tr: 'Konumsal Bilişim / CBS',
    },
    image: getAssetUrl('images/gezenti.png'),
    github: 'https://github.com/elanurleylek',
    architecture: {
      en: 'React frontend communicates with .NET/C# REST API backend. PostgreSQL with PostGIS extension handles spatial indexing and queries. GeoServer serves map layers via WMS/WFS protocols. OpenLayers renders vector/tile layers on the client side.',
      tr: 'React frontend, .NET/C# REST API backend ile haberleşir. PostGIS eklentili PostgreSQL konumsal indeksleme ve sorguları yönetir. GeoServer harita katmanlarını WMS/WFS protokolleriyle sunar; OpenLayers ise istemci tarafında render eder.',
    },
    featured: true,
    gallery: [
      getAssetUrl('images/gezenti-map.png'),
    ],
  },
  {
    id: 'fatigue-detection',
    title: 'Driver Fatigue Detection',
    subtitle: {
      en: 'Real-Time Mobile Driver Safety & Fatigue Monitoring System',
      tr: 'Gerçek Zamanlı Mobil Sürücü Yorgunluk ve Güvenlik Takip Sistemi',
    },
    description: {
      en: 'A Flutter mobile application utilizing computer vision to detect driver drowsiness and fatigue through facial landmark analysis, eye blink frequency, and yawning recognition with live telemetry and voice alerts.',
      tr: 'Yüz hatları analizi, göz kırpma frekansı ve esneme tespitiyle sürücü yorgunluğunu gerçek zamanlı tespit eden, sesli uyarılar ve telemetri takibi sunan Flutter tabanlı mobil yapay zeka uygulaması.',
    },
    problem: {
      en: 'Drowsy driving is a major cause of traffic accidents. Drivers lack proactive, real-time feedback on fatigue levels, and hardware solutions are costly and inaccessible for daily drivers.',
      tr: 'Yorgun ve uykusuz araç kullanımı trafik kazalarının başlıca nedenlerindendir. Sürücüler yorgunluk seviyeleri hakkında anlık geri bildirim alamamakta, donanım tabanlı çözümler ise yüksek maliyetli kalmaktadır.',
    },
    solution: {
      en: 'Built an accessible mobile solution with Flutter and Google ML Kit that analyzes facial landmarks at <50ms latency with 98% accuracy. Integrated Firebase Firestore for drive logging and Geolocator for live route tracking.',
      tr: 'Flutter ve Google ML Kit kullanılarak <50ms gecikme ve %98 doğrulukla yüz işaretlerini analiz eden mobil çözüm geliştirildi. Sürüş telemetrisi Firebase Firestore ile bulutta saklanırken, Geolocator ile canlı rota ve hız takibi sağlandı.',
    },
    keyFeatures: {
      en: [
        'Real-time face detection and landmark tracking via Google ML Kit',
        'Eye-Aspect-Ratio (EAR) analysis for microsleep detection',
        'Yawning and head posture change monitoring',
        'Immediate voice safety warnings to alert drowsy drivers',
        'GPS live route tracking and speed telematics with Geolocator',
        'Firebase Firestore integration for driving session history',
      ],
      tr: [
        'Google ML Kit ile gerçek zamanlı yüz ve mimik tespiti',
        'Göz Açıklık Oranı (EAR) analizi ile mikrouyku tespiti',
        'Esneme ve baş pozisyonu değişimlerini algılama',
        'Kritik anlarda anında sesli ikaz ve uyarı sistemi',
        'Geolocator ile canlı GPS rota takibi ve sürüş telemetrisi',
        'Firebase Firestore ile sürüş seansları ve yorgunluk geçmişi kaydı',
      ],
    },
    technologies: ['Flutter', 'Dart', 'Google ML Kit', 'Firebase Firestore', 'Geolocator', 'Computer Vision'],
    category: {
      en: 'Mobile / AI',
      tr: 'Mobil / Yapay Zeka',
    },
    image: getAssetUrl('images/fatigue-detection.png'),
    github: 'https://github.com/elanurleylek',
    featured: true,
  },
  {
    id: 'robosphere',
    title: 'Robosphere',
    subtitle: {
      en: 'Interactive 3D Robotics & AI Platform',
      tr: 'İnteraktif 3D Robotik Simülasyon ve Yapay Zeka Platformu',
    },
    description: {
      en: 'A cross-platform web and mobile educational platform featuring Three.js 3D robot arm simulations, interactive AI chatbot, and responsive learning interfaces.',
      tr: 'Three.js destekli 3D robot kolu simülasyonu, entegre yapay zeka öğrenim asistanı ve modern arayüzler barındıran çapraz platform eğitim sistemi.',
    },
    problem: {
      en: 'Robotics education requires hands-on kinematics practice, but physical robotics hardware is cost-prohibitive and inaccessible for many students.',
      tr: 'Robotik eğitimi uygulamalı kinematik deneyimi gerektirir; fakat fiziksel robot kitleri yüksek maliyetli ve erişimi kısıtlıdır.',
    },
    solution: {
      en: 'Constructed an interactive web simulation with Three.js for real-time 3D robot manipulation, paired with an AI chatbot and packaged into a mobile application using Capacitor.js.',
      tr: 'Three.js ile gerçek zamanlı 3D robot kontrolü sunan interaktif web simülasyonu oluşturuldu, yapay zeka sohbet botu entegre edildi ve Capacitor.js ile mobil ortama aktarıldı.',
    },
    keyFeatures: {
      en: [
        'Interactive 3D robotic arm simulation with Three.js',
        'Kinematics visualization and axis manipulation',
        'AI chatbot assistant for robotics concept explanations',
        'Web-to-mobile compilation with Capacitor.js',
        'Modern responsive UI with Tailwind CSS',
      ],
      tr: [
        'Three.js ile gerçek zamanlı 3D robot kolu simülasyonu',
        'Kinematik görselleştirme ve serbest eksen kontrolü',
        'Robotik kavramlarını açıklayan yapay zeka sohbet asistanı',
        'Capacitor.js ile web tabanlı mimarinin mobile dönüştürülmesi',
        'Tailwind CSS ile modern ve duyarlı kullanıcı arayüzü',
      ],
    },
    technologies: ['React', 'TypeScript', 'Three.js', 'Capacitor.js', 'Tailwind CSS', 'AI'],
    category: {
      en: '3D / Web & Mobile',
      tr: '3D / Web & Mobil',
    },
    image: getAssetUrl('images/robosphere.png'),
    github: 'https://github.com/elanurleylek',
    featured: true,
    gallery: [
      getAssetUrl('images/robosphere-3d.png'),
      getAssetUrl('images/robosphere-projects.png'),
      getAssetUrl('images/robosphere-chatbot.png'),
      getAssetUrl('images/robosphere-mobile-home.png'),
      getAssetUrl('images/robosphere-mobile-menu.png'),
    ],
  },
  {
    id: 'spring-fullstack',
    title: 'Enterprise Full-Stack Application',
    subtitle: {
      en: 'Enterprise Full-Stack Web Application with Spring Boot & React',
      tr: 'Spring Boot ve React ile Kurumsal Full-Stack Web Uygulaması',
    },
    description: {
      en: 'A scalable enterprise web application with Java Spring Boot backend, React modern frontend, PostgreSQL database integration, and secure RESTful APIs.',
      tr: 'Java Spring Boot backend mimarisi, React modern ön yüzü, PostgreSQL ilişkisel veritabanı ve güvenli RESTful API uç noktaları barındıran kurumsal web uygulaması.',
    },
    problem: {
      en: 'Enterprise systems demand strict separation of concerns, secure transaction handling, and scalable API architecture.',
      tr: 'Kurumsal sistemler katmanlı mimari, güvenli veri akışı ve yüksek performanslı API sözleşmeleri gerektirir.',
    },
    solution: {
      en: 'Implemented layered architecture with Spring Boot (Controller, Service, Repository), JPA/Hibernate ORM with PostgreSQL, and responsive modular React components.',
      tr: 'Spring Boot ile katmanlı mimari (Controller, Service, Repository), PostgreSQL ile JPA/Hibernate ORM yapısı ve modüler React bileşenleri geliştirildi.',
    },
    keyFeatures: {
      en: [
        'RESTful API design and documentation with Spring Boot',
        'PostgreSQL database persistence with JPA/Hibernate',
        'React modern component and state management',
        'Clean architecture with service and repository layers',
        'Validation, error handling, and transactional integrity',
      ],
      tr: [
        'Spring Boot ile RESTful API tasarımı ve veri doğrulama',
        'PostgreSQL ve JPA/Hibernate ile ilişkisel veri yönetimi',
        'React ile modüler bileşen ve durum yönetimi',
        'Servis ve repository katmanlarıyla temiz mimari',
        'Kapsamlı hata yönetimi ve işlem (transaction) güvenliği',
      ],
    },
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'REST API', 'Hibernate'],
    category: {
      en: 'Enterprise Full-Stack',
      tr: 'Kurumsal Full-Stack',
    },
    image: getAssetUrl('images/springboot.jpg'),
    github: 'https://github.com/elanurleylek',
    featured: false,
  },
  {
    id: 'techemmi',
    title: 'TechEmmi Platform',
    subtitle: {
      en: 'Agile Blog Platform with Node.js & MongoDB',
      tr: 'Node.js ve MongoDB ile Çevik Blog ve İçerik Platformu',
    },
    description: {
      en: 'A Node.js web application for technical content sharing. Served as Scrum Master during development, coordinating sprint planning and task execution.',
      tr: 'Teknik içerik paylaşımı sunan Node.js web platformu. Geliştirme sürecinde Scrum Master olarak sprint planlama ve iş akış koordinasyonu yönetildi.',
    },
    problem: {
      en: 'Engineering teams require centralized technical documentation platforms alongside practical experience in Agile/Scrum delivery.',
      tr: 'Yazılım ekipleri teknik bilgi paylaşımı yapabilecekleri bir platforma ve pratik Agile/Scrum süreç yönetimi deneyimine ihtiyaç duyar.',
    },
    solution: {
      en: 'Built a content platform with Express.js and MongoDB. Managed team iterations, standups, and backlog as Scrum Master.',
      tr: 'Express.js ve MongoDB ile içerik platformu inşa edildi. Scrum Master rolüyle sprintler, günlük toplantılar ve ürün gereksinimleri koordine edildi.',
    },
    keyFeatures: {
      en: [
        'Content management and authoring workflows',
        'User authentication and session security',
        'MongoDB NoSQL database modeling',
        'Scrum Master role: Sprint planning & team alignment',
      ],
      tr: [
        'İçerik yönetimi ve yayınlama iş akışları',
        'Kullanıcı kimlik doğrulama ve oturum güvenliği',
        'MongoDB NoSQL veri modellemesi',
        'Scrum Master rolü: Sprint planlama ve ekip koordinasyonu',
      ],
    },
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Agile / Scrum'],
    category: {
      en: 'Web Development',
      tr: 'Web Geliştirme',
    },
    image: getAssetUrl('images/techemmi.jpg'),
    github: 'https://github.com/elanurleylek',
    featured: false,
  },
];

/* ========================================
   EDUCATION DATA
   ======================================== */

export interface Education {
  degree: {
    en: string;
    tr: string;
  };
  university: {
    en: string;
    tr: string;
  };
  faculty: {
    en: string;
    tr: string;
  };
  location: {
    en: string;
    tr: string;
  };
  period: {
    en: string;
    tr: string;
  };
  graduationStatus: {
    en: string;
    tr: string;
  };
  graduationDate: {
    en: string;
    tr: string;
  };
  gpa: {
    label: {
      en: string;
      tr: string;
    };
    value: string;
  };
  highlights: {
    en: string[];
    tr: string[];
  };
}

export const educationData: Education = {
  degree: {
    en: 'Bachelor of Science in Software Engineering',
    tr: 'Yazılım Mühendisliği Lisans Derecesi',
  },
  university: {
    en: 'Fırat University',
    tr: 'Fırat Üniversitesi',
  },
  faculty: {
    en: 'Faculty of Technology / Engineering',
    tr: 'Teknoloji Fakültesi',
  },
  location: {
    en: 'Elazığ, Turkey',
    tr: 'Elazığ, Türkiye',
  },
  period: {
    en: '2022 — 2026',
    tr: '2022 — 2026',
  },
  graduationStatus: {
    en: 'Graduated: June 2026',
    tr: 'Mezuniyet: Haziran 2026',
  },
  graduationDate: {
    en: 'June 2026',
    tr: 'Haziran 2026',
  },
  gpa: {
    label: {
      en: 'GPA / GANO',
      tr: 'GANO / AGNO',
    },
    value: '3.xx / 4.00', // Configurable
  },
  highlights: {
    en: [
      'Comprehensive curriculum in Software Architecture, Algorithms, Database Systems, Object-Oriented Design, and Software Testing.',
      'Capstone Projects in Geospatial (GIS) full-stack development (GEZENTI) and Real-Time Mobile Computer Vision (Driver Fatigue Detection).',
      'Completed Long-term Industry Workplace Training (İş Yeri Eğitimi) at Halkbank Headquarters as Business Analyst / Software Intern.',
    ],
    tr: [
      'Yazılım Mimarisi, Algoritmalar, Veritabanı Sistemleri, Nesne Yönelimli Tasarım ve Yazılım Testi alanlarında kapsamlı mühendislik eğitimi.',
      'Konumsal Bilişim / CBS (GEZENTI) ve Gerçek Zamanlı Mobil Yapay Zeka (Sürücü Yorgunluk Tespiti) alanlarında başarılı bitirme ve mühendislik projeleri.',
      'Halkbank Genel Müdürlüğü bünyesinde İş Analisti / Yazılım Stajyeri olarak uzun dönem İş Yeri Eğitimi stajı tamamlandı.',
    ],
  },
};

/* ========================================
   EXPERIENCE DATA
   ======================================== */

export interface Experience {
  id: string;
  company: string;
  role: {
    en: string;
    tr: string;
  };
  period: {
    en: string;
    tr: string;
  };
  location: {
    en: string;
    tr: string;
  };
  type: 'work' | 'volunteer' | 'program';
  typeLabel: {
    en: string;
    tr: string;
  };
  highlights: {
    en: string[];
    tr: string[];
  };
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'halkbank',
    company: 'HALKBANK',
    role: {
      en: 'Business Analysis / Software Intern',
      tr: 'İş Analisti / Yazılım Stajyeri',
    },
    period: {
      en: 'Feb 2026 — Jun 2026',
      tr: 'Şubat 2026 — Haziran 2026',
    },
    location: {
      en: 'Istanbul, Turkey',
      tr: 'İstanbul, Türkiye',
    },
    type: 'work',
    typeLabel: {
      en: 'Internship / Long-term Training',
      tr: 'Uzun Dönem Staj / İş Yeri Eğitimi',
    },
    highlights: {
      en: [
        'Architected and documented 20+ enterprise banking workflows using BPMN 2.0 notation across the complete SDLC lifecycle.',
        'Conducted functional, regression, and contract testing for 30+ RESTful APIs via Swagger, securing a 100% test scenario pass rate.',
        'Executed Windows 11 enterprise compatibility validation, tracking and resolving QA software defects.',
        'Actively participated in 8 bi-weekly Agile/Scrum sprint cycles, backlog refinements, and cross-functional team meetings.',
      ],
      tr: [
        'BPMN 2.0 standardıyla 20+ kritik bankacılık iş sürecinin modelleme, analiz ve teknik dokümantasyon süreçleri yürütüldü.',
        'Swagger üzerinden 30+ RESTful API için fonksiyonel, regresyon ve servis doğrulama testleri gerçekleştirildi.',
        'Windows 11 kurumsal sistem uyumluluk ve fonksiyonel kalite güvence (QA) testleri yürütüldü.',
        'Çevik (Agile/Scrum) sprint döngülerine, günlük toplantılara ve iş birimi koordinasyon süreçlerine aktif katılım sağlandı.',
      ],
    },
    technologies: ['BPMN 2.0', 'Swagger', 'REST API', 'SDLC', 'Agile / Scrum', 'QA Testing'],
  },
  {
    id: 'basarsoft',
    company: 'BAŞARSOFT',
    role: {
      en: 'GIS Software Intern',
      tr: 'CBS (GIS) Yazılım Stajyeri',
    },
    period: {
      en: 'Aug 2025 — Sep 2025',
      tr: 'Ağustos 2025 — Eylül 2025',
    },
    location: {
      en: 'Ankara, Turkey',
      tr: 'Ankara, Türkiye',
    },
    type: 'work',
    typeLabel: {
      en: 'Internship',
      tr: 'Yaz Dönemi Stajı',
    },
    highlights: {
      en: [
        'Administered and queried spatial databases utilizing PostgreSQL and PostGIS over 50,000+ geospatial records.',
        'Engineered 5+ interactive GIS map layers using OpenLayers and React for high-performance spatial visualization.',
        'Designed intuitive spatial dashboard interfaces and contributed to geospatial requirement workflows.',
      ],
      tr: [
        'PostgreSQL ve PostGIS veritabanlarında 50.000+ konumsal veri kaydı üzerinde mekansal sorgular ve optimizasyonlar yürütüldü.',
        'OpenLayers ve React ile 5+ interaktif harita katmanı ve CBS veri görselleştirme arayüzü geliştirildi.',
        'Konumsal veri analizi ve kullanıcı arayüzü entegrasyonu süreçlerine katkıda bulunuldu.',
      ],
    },
    technologies: ['PostgreSQL', 'PostGIS', 'OpenLayers', 'React', 'GIS / CBS', 'Spatial Data'],
  },
  {
    id: 'kolaysoft',
    company: 'KOLAYSOFT',
    role: {
      en: 'Full-Stack Software Intern',
      tr: 'Full-Stack Yazılım Stajyeri',
    },
    period: {
      en: 'Sep 2024 — Nov 2024',
      tr: 'Eylül 2024 — Kasım 2024',
    },
    location: {
      en: 'Ankara, Turkey (Remote)',
      tr: 'Ankara, Türkiye (Uzaktan)',
    },
    type: 'work',
    typeLabel: {
      en: 'Internship',
      tr: 'Staj',
    },
    highlights: {
      en: [
        'Developed full-stack web modules using React and Java Spring Boot, integrating 15+ RESTful API endpoints.',
        'Modeled relational database schemas and optimized transactional CRUD queries in PostgreSQL.',
        'Designed modular, responsive UI components aligning with enterprise design guidelines.',
      ],
      tr: [
        'React ve Java Spring Boot kullanılarak 15+ RESTful API uç noktası entegrasyonuna sahip full-stack modüller geliştirildi.',
        'PostgreSQL ilişkisel veritabanı şemaları modellendi ve CRUD sorguları optimize edildi.',
        'Modern, performanslı ve kullanıcı dostu arayüz bileşenleri inşa edildi.',
      ],
    },
    technologies: ['React', 'Spring Boot', 'Java', 'PostgreSQL', 'REST API'],
  },
  {
    id: 'code23',
    company: 'CODE23 FIRAT',
    role: {
      en: 'Mobile Application Developer (Program & Project Team)',
      tr: 'Mobil Uygulama Geliştirici (Program & Proje Ekibi)',
    },
    period: {
      en: 'Jan 2024 — Apr 2024',
      tr: 'Ocak 2024 — Nisan 2024',
    },
    location: {
      en: 'Elazığ, Turkey (Hybrid)',
      tr: 'Elazığ, Türkiye (Hibrit)',
    },
    type: 'program',
    typeLabel: {
      en: 'Development Program & Project Team',
      tr: 'Geliştirme Programı & Proje Ekibi',
    },
    highlights: {
      en: [
        'Engineered cross-platform mobile applications using Flutter and React Native in a collaborative team setting.',
        'Designed 20+ responsive mobile UI/UX screen components and interactive prototypes in Figma.',
        'Applied mobile state management patterns and REST API client integrations.',
      ],
      tr: [
        'Fırat Üniversitesi & sektör iş birliği programı kapsamında Flutter ve React Native ile çapraz platform mobil uygulamalar geliştirildi.',
        'Figma ile 20+ duyarlı mobil kullanıcı arayüzü (UI/UX) bileşeni ve prototipi tasarlandı.',
        'Mobil durum yönetimi ve REST API istemci entegrasyonları uygulandı.',
      ],
    },
    technologies: ['Flutter', 'React Native', 'Figma', 'Mobile UI/UX', 'Dart'],
  },
  {
    id: 't3ai',
    company: 'T3 AI (T3 Foundation & Baykar)',
    role: {
      en: 'Volunteer Researcher',
      tr: 'Gönüllü Araştırmacı',
    },
    period: {
      en: 'Sep 2024 — Jan 2026',
      tr: 'Eylül 2024 — Ocak 2026',
    },
    location: {
      en: 'Turkey (Remote)',
      tr: 'Türkiye (Uzaktan)',
    },
    type: 'volunteer',
    typeLabel: {
      en: 'AI Research & Open Source',
      tr: 'Yapay Zeka Ar-Ge & Açık Kaynak',
    },
    highlights: {
      en: [
        'Curated, benchmarked, and evaluated 10,000+ prompt-response token pairs for Turkish open-source Large Language Model (LLM) R&D.',
        'Contributed to data preparation, semantic filtering, and evaluation pipelines.',
        'Analyzed model inference behaviors and benchmark metrics across diverse tasks.',
      ],
      tr: [
        'Türkçe açık kaynak Büyük Dil Modeli (LLM) Ar-Ge çalışmaları kapsamında 10.000+ komut-yanıt veri setinin hazırlanması ve değerlendirilmesi yürütüldü.',
        'Veri ön işleme, anlamsal doğrulama ve model yanıt kalite kontrol süreçlerine katkı sağlandı.',
        'Doğal Dil İşleme (NLP) ve LLM performans metrikleri analiz edildi.',
      ],
    },
    technologies: ['LLM', 'NLP', 'Data Curation', 'Model Evaluation', 'AI Research'],
  },
];

/* ========================================
   SKILLS DATA (ATS Standardized)
   ======================================== */

export interface SkillCategory {
  name: {
    en: string;
    tr: string;
  };
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: {
      en: 'Programming Languages',
      tr: 'Programlama Dilleri',
    },
    icon: 'code',
    skills: ['Java', 'C#', 'TypeScript', 'JavaScript', 'Dart', 'Python', 'SQL'],
  },
  {
    name: {
      en: 'Frontend & Mobile',
      tr: 'Frontend & Mobil',
    },
    icon: 'layout',
    skills: ['React', 'Flutter', 'React Native', 'Tailwind CSS', 'OpenLayers', 'HTML5 / CSS3'],
  },
  {
    name: {
      en: 'Backend & APIs',
      tr: 'Backend & API Mimarisi',
    },
    icon: 'server',
    skills: ['Spring Boot', '.NET', 'Node.js', 'Express.js', 'REST API', 'Hibernate'],
  },
  {
    name: {
      en: 'Databases & Geospatial (GIS)',
      tr: 'Veritabanı & Konumsal Bilişim (CBS)',
    },
    icon: 'database',
    skills: ['PostgreSQL', 'PostGIS', 'MongoDB', 'GeoServer', 'QGIS', 'Firebase Firestore'],
  },
  {
    name: {
      en: 'AI & Computer Vision',
      tr: 'Yapay Zeka & Bilgisayarlı Görü',
    },
    icon: 'brain',
    skills: ['Google ML Kit', 'OpenCV', 'YOLOv8', 'LLM Data Curation'],
  },
  {
    name: {
      en: 'Tools, DevOps & QA',
      tr: 'Araçlar, DevOps & Kalite',
    },
    icon: 'wrench',
    skills: ['Git', 'Docker', 'Swagger', 'Figma', 'BPMN 2.0', 'SDLC', 'Agile / Scrum', 'Postman'],
  },
];

/* ========================================
   LANGUAGES SPOKEN
   ======================================== */

export interface LanguageSkill {
  language: {
    en: string;
    tr: string;
  };
  level: {
    en: string;
    tr: string;
  };
}

export const spokenLanguages: LanguageSkill[] = [
  {
    language: {
      en: 'English',
      tr: 'İngilizce',
    },
    level: {
      en: 'B1',
      tr: 'B1',
    },
  },
  {
    language: {
      en: 'Turkish',
      tr: 'Türkçe',
    },
    level: {
      en: 'Native',
      tr: 'Anadil',
    },
  },
];

/* ========================================
   CERTIFICATIONS DATA
   ======================================== */

export interface Certification {
  name: string;
  category: {
    en: string;
    tr: string;
  };
}

export const certifications: Certification[] = [
  { name: 'IBM Cybersecurity Fundamentals', category: { en: 'Cybersecurity', tr: 'Siber Güvenlik' } },
  { name: 'IBM & Kodluyoruz CyberStart', category: { en: 'Cybersecurity', tr: 'Siber Güvenlik' } },
  { name: 'Turkcell — Siber Güvenliğe Giriş', category: { en: 'Cybersecurity', tr: 'Siber Güvenlik' } },
  { name: 'Web Programlama 101 / 201 / 301', category: { en: 'Web & Systems', tr: 'Web & Sistem' } },
  { name: 'Linux 101', category: { en: 'Web & Systems', tr: 'Web & Sistem' } },
  { name: 'Blockchain Basics', category: { en: 'Blockchain', tr: 'Blokzincir' } },
  { name: 'Yazılımcılar için İngilizce', category: { en: 'Professional', tr: 'Mesleki Gelişim' } },
  { name: 'IBM Professional Skills', category: { en: 'Professional', tr: 'Mesleki Gelişim' } },
];

/* ========================================
   BUSINESS ANALYSIS / BEYOND CODING DATA
   ======================================== */

export interface BusinessSkill {
  name: {
    en: string;
    tr: string;
  };
  description: {
    en: string;
    tr: string;
  };
  icon: string;
}

export const businessSkillsData: BusinessSkill[] = [
  {
    name: {
      en: 'Requirement Analysis',
      tr: 'Gereksinim Analizi',
    },
    description: {
      en: 'Eliciting, structuring, and documenting business and functional specifications.',
      tr: 'İş ve fonksiyonel gereksinimlerin belirlenmesi, analiz edilmesi ve dokümantasyonu.',
    },
    icon: 'clipboard-list',
  },
  {
    name: {
      en: 'Business Process Modeling (BPMN 2.0)',
      tr: 'İş Süreci Modelleme (BPMN 2.0)',
    },
    description: {
      en: 'Visualizing enterprise workflows and optimizing system interactions with standard BPMN 2.0.',
      tr: 'Kurumsal iş akışlarının BPMN 2.0 standartlarında modellenmesi ve optimizasyonu.',
    },
    icon: 'workflow',
  },
  {
    name: {
      en: 'SDLC & Delivery Management',
      tr: 'SDLC & Yaşam Döngüsü',
    },
    description: {
      en: 'End-to-end management of software engineering lifecycles from analysis to deployment.',
      tr: 'Yazılım geliştirme yaşam döngüsünün analizden canlıya alıma uçtan uca yönetimi.',
    },
    icon: 'repeat',
  },
  {
    name: {
      en: 'REST API & Contract Testing',
      tr: 'REST API & Servis Testi',
    },
    description: {
      en: 'Validating API contracts, schemas, and endpoint responses with Swagger and Postman.',
      tr: 'Swagger ve Postman ile API sözleşmelerinin, şemaların ve yanıtların test edilmesi.',
    },
    icon: 'test-tube',
  },
  {
    name: {
      en: 'Agile & Scrum Framework',
      tr: 'Agile & Scrum Metodolojisi',
    },
    description: {
      en: 'Sprint planning, backlog refinement, daily standups, and iterative software delivery.',
      tr: 'Sprint planlama, iş listesi iyileştirme, standup toplantıları ve çevik teslimat.',
    },
    icon: 'kanban',
  },
  {
    name: {
      en: 'Quality Assurance & Functional QA',
      tr: 'Kalite Güvence & Fonksiyonel Test',
    },
    description: {
      en: 'Test case execution, regression validation, defect reporting, and issue tracking.',
      tr: 'Test senaryolarının koşturulması, regresyon doğrulaması ve hata takip yönetimi.',
    },
    icon: 'check-circle',
  },
];

/* ========================================
   NAV LINKS
   ======================================== */

export interface NavLink {
  label: {
    en: string;
    tr: string;
  };
  href: string;
  icon?: ReactNode;
}

export const navLinks: NavLink[] = [
  { label: { en: 'Home', tr: 'Ana Sayfa' }, href: '#home' },
  { label: { en: 'About', tr: 'Hakkımda' }, href: '#about' },
  { label: { en: 'Projects', tr: 'Projeler' }, href: '#projects' },
  { label: { en: 'Experience', tr: 'Deneyim' }, href: '#experience' },
  { label: { en: 'Skills', tr: 'Yetenekler' }, href: '#skills' },
  { label: { en: 'Contact', tr: 'İletişim' }, href: '#contact' },
];
