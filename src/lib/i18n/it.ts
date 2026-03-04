const it = {
  // ============ NAVBAR ============
  nav: {
    home: 'Home',
    solutions: 'Soluzioni',
    about: 'Chi Siamo',
    contact: 'Contatti',
    login: 'Accedi',
    portal: 'Vai al Portale',
  },

  // ============ HERO ============
  hero: {
    badge: 'Piattaforma Software AEC',
    title: 'Software innovativo per',
    titleHighlight: 'Architettura, Edilizia e Costruzioni',
    subtitle:
      'AEC Nexus sviluppa strumenti desktop professionali per architetti, ingegneri, geometri e imprese edili. Soluzioni pensate per il settore construction italiano.',
    cta: 'Scopri i nostri software',
    ctaSecondary: 'Accedi al portale',
  },

  // ============ STATS ============
  stats: {
    software: 'Software Rilasciati',
    downloads: 'Downloads Totali',
    clients: 'Professionisti AEC',
    uptime: 'Disponibilità',
  },

  // ============ SOLUTIONS ============
  solutions: {
    sectionLabel: 'Le nostre soluzioni',
    title: 'Software per ogni esigenza del settore AEC',
    subtitle:
      'Dalla progettazione architettonica alla gestione del cantiere, AEC Nexus offre strumenti affidabili che funzionano anche offline.',
    items: [
      {
        title: 'Progettazione Architettonica',
        description:
          'Strumenti per la modellazione, il calcolo strutturale e la presentazione di progetti architettonici professionali.',
        icon: 'Ruler',
      },
      {
        title: 'Gestione Cantiere',
        description:
          'Software per il coordinamento delle attività di cantiere, dalla pianificazione al monitoraggio dei lavori in corso.',
        icon: 'HardHat',
      },
      {
        title: 'Analisi Documentale',
        description:
          'Parsing e analisi automatica di documenti tecnici, computi metrici, capitolati e certificazioni energetiche.',
        icon: 'FileSearch',
      },
      {
        title: 'Rilievo e Topografia',
        description:
          'Strumenti per geometri e topografi: elaborazione dati di rilievo, catasto e pratiche edilizie.',
        icon: 'Map',
      },
      {
        title: 'Calcolo Strutturale',
        description:
          'Moduli di verifica e calcolo per strutture in cemento armato, acciaio e legno conformi alle NTC.',
        icon: 'Calculator',
      },
      {
        title: 'Aggiornamenti Automatici',
        description:
          'Ogni software si aggiorna automaticamente. Distribuiamo le nuove versioni via GitHub Actions direttamente sulla piattaforma.',
        icon: 'RefreshCw',
      },
    ],
  },

  // ============ ABOUT ============
  about: {
    sectionLabel: 'Chi siamo',
    title: 'Il partner tecnologico del settore costruzioni',
    description1:
      'AEC Nexus nasce dall\'esigenza concreta di fornire software desktop specializzati per i professionisti dell\'edilizia italiana. Sappiamo che in cantiere la connessione internet non è sempre disponibile: per questo i nostri software funzionano completamente offline.',
    description2:
      'La nostra piattaforma distribuisce gli aggiornamenti in modo trasparente. Quando pubblichiamo una nuova versione su GitHub, il rilascio arriva automaticamente, pronto per il download.',
    values: [
      { title: 'Affidabilità', description: 'Software testati per l\'uso in cantiere, anche senza connessione internet.' },
      { title: 'Semplicità', description: 'Interfacce intuitive, progettate per professionisti che devono lavorare, non perdere tempo.' },
      { title: 'Aggiornamenti continui', description: 'Pipeline CI/CD con GitHub Actions: ogni rilascio arriva automaticamente al portale.' },
    ],
  },

  // ============ SOFTWARE LIST ============
  softwareList: {
    sectionLabel: 'I Nostri Software',
    title: 'Strumenti pronti per il download',
    subtitle: 'Accedi al portale per scaricare i software disponibili per il tuo account.',
    noSoftware: 'Nessun software disponibile al momento.',
    version: 'Versione',
    download: 'Scarica',
    noVersion: 'Coming soon',
    categories: {
      architecture: 'Architettura',
      engineering: 'Ingegneria',
      construction: 'Edilizia',
      surveying: 'Geometria',
      general: 'Generale',
    },
  },

  // ============ CTA ============
  cta: {
    title: 'Pronto a migliorare il tuo flusso di lavoro?',
    subtitle:
      'Accedi alla piattaforma AEC Nexus e scarica gli strumenti professionali per il tuo studio o la tua impresa.',
    button: 'Accedi ora',
  },

  // ============ FOOTER ============
  footer: {
    description:
      'Software professionali per il settore Architettura, Edilizia e Costruzioni.',
    product: 'Prodotti',
    productLinks: ['Software Desktop', 'Aggiornamenti', 'Documentazione API', 'Changelog'],
    company: 'Azienda',
    companyLinks: ['Chi Siamo', 'Contatti', 'Carriere', 'Blog'],
    legal: 'Legale',
    legalLinks: ['Privacy Policy', 'Termini di Servizio', 'Cookie Policy'],
    copyright: '© 2026 AEC Nexus. Tutti i diritti riservati.',
    madeIn: 'Progettato e sviluppato in Italia 🇮🇹',
  },

  // ============ LOGIN ============
  login: {
    title: 'Accedi ad AEC Nexus',
    subtitle: 'Inserisci le tue credenziali per accedere al portale',
    email: 'Email',
    password: 'Password',
    submit: 'Accedi',
    loading: 'Accesso in corso...',
    error: 'Errore durante il login',
    connectionError: 'Errore di connessione',
    demo: 'Demo: admin@aecnexus.com / admin123',
    backToHome: 'Torna alla home',
  },
};

export default it;
export type Translations = typeof it;
