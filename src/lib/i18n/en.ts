import type { Translations } from './it';

const en: Translations = {
  // ============ NAVBAR ============
  nav: {
    home: 'Home',
    solutions: 'Solutions',
    about: 'About',
    contact: 'Contact',
    login: 'Sign In',
    portal: 'Go to Portal',
  },

  // ============ HERO ============
  hero: {
    badge: 'AEC Software Platform',
    title: 'Innovative software for',
    titleHighlight: 'Architecture, Engineering & Construction',
    subtitle:
      'AEC Nexus builds professional desktop tools for architects, engineers, surveyors and construction companies. Purpose-built solutions for the AEC industry.',
    cta: 'Discover our software',
    ctaSecondary: 'Access the portal',
  },

  // ============ STATS ============
  stats: {
    software: 'Software Released',
    downloads: 'Total Downloads',
    clients: 'AEC Professionals',
    uptime: 'Uptime',
  },

  // ============ SOLUTIONS ============
  solutions: {
    sectionLabel: 'Our solutions',
    title: 'Software for every AEC need',
    subtitle:
      'From architectural design to site management, AEC Nexus provides reliable tools that work even offline.',
    items: [
      {
        title: 'Architectural Design',
        description:
          'Tools for modeling, structural calculation and presentation of professional architectural projects.',
        icon: 'Ruler',
      },
      {
        title: 'Site Management',
        description:
          'Software for coordinating construction site activities, from planning to monitoring works in progress.',
        icon: 'HardHat',
      },
      {
        title: 'Document Analysis',
        description:
          'Automated parsing and analysis of technical documents, bill of quantities, specifications and energy certificates.',
        icon: 'FileSearch',
      },
      {
        title: 'Survey & Topography',
        description:
          'Tools for surveyors: survey data processing, cadastral records and building permits.',
        icon: 'Map',
      },
      {
        title: 'Structural Analysis',
        description:
          'Verification and calculation modules for reinforced concrete, steel and timber structures.',
        icon: 'Calculator',
      },
      {
        title: 'Automatic Updates',
        description:
          'Every software updates automatically. We distribute new versions via GitHub Actions directly to the platform.',
        icon: 'RefreshCw',
      },
    ],
  },

  // ============ ABOUT ============
  about: {
    sectionLabel: 'About us',
    title: 'The technology partner for construction',
    description1:
      'AEC Nexus was born from the real need to provide specialized desktop software for Italian construction professionals. We know that internet connection is not always available on site — that\'s why our software works completely offline.',
    description2:
      'Our platform distributes updates seamlessly. When we publish a new version on GitHub, it automatically reaches the portal, ready for download.',
    values: [
      { title: 'Reliability', description: 'Software tested for on-site use, even without internet.' },
      { title: 'Simplicity', description: 'Intuitive interfaces, designed for professionals who need to work, not waste time.' },
      { title: 'Continuous Updates', description: 'CI/CD pipeline with GitHub Actions: every release reaches the portal automatically.' },
    ],
  },

  // ============ SOFTWARE LIST ============
  softwareList: {
    sectionLabel: 'Our Software',
    title: 'Tools ready for download',
    subtitle: 'Sign in to the portal to download the software available for your account.',
    noSoftware: 'No software available at the moment.',
    version: 'Version',
    download: 'Download',
    noVersion: 'Coming soon',
    categories: {
      architecture: 'Architecture',
      engineering: 'Engineering',
      construction: 'Construction',
      surveying: 'Surveying',
      general: 'General',
    },
  },

  // ============ CTA ============
  cta: {
    title: 'Ready to improve your workflow?',
    subtitle:
      'Access the AEC Nexus platform and download professional tools for your practice or company.',
    button: 'Sign in now',
  },

  // ============ FOOTER ============
  footer: {
    description:
      'Professional software for the Architecture, Engineering & Construction industry.',
    product: 'Products',
    productLinks: ['Desktop Software', 'Updates', 'API Documentation', 'Changelog'],
    company: 'Company',
    companyLinks: ['About Us', 'Contact', 'Careers', 'Blog'],
    legal: 'Legal',
    legalLinks: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
    copyright: '© 2026 AEC Nexus. All rights reserved.',
    madeIn: 'Designed and developed in Italy 🇮🇹',
  },

  // ============ LOGIN ============
  login: {
    title: 'Sign in to AEC Nexus',
    subtitle: 'Enter your credentials to access the portal',
    email: 'Email',
    password: 'Password',
    submit: 'Sign In',
    loading: 'Signing in...',
    error: 'Login error',
    connectionError: 'Connection error',
    demo: 'Demo: admin@aecnexus.com / admin123',
    backToHome: 'Back to home',
  },
};

export default en;
