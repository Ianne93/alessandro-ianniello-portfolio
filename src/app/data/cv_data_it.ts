import {
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from '../models/portfolio.model';

export const PROFILE_DATA_IT: ProfileData = {
  name: 'Alessandro Ianniello',
  initials: 'AI',
  roleTitle: 'Full Stack Developer | .NET & Angular',
  role: 'Full Stack Developer',
  tagline:
    'Full Stack Developer con 3 anni di esperienza nello sviluppo e nella manutenzione di applicazioni web enterprise negli ecosistemi Microsoft e Angular — dalle REST API e ottimizzazione SQL Server fino alla realizzazione di interfacce responsive.',
  location: 'Torino, Italia',
  email: 'alessandro.ianniello@hotmail.it',
  linkedinUrl: 'https://www.linkedin.com/in/a-ianniello',
  linkedinLabel: 'linkedin.com/in/a-ianniello',
  telephone: '+39 347 83 69 205',
  // Aggiungi qui l'URL GitHub quando disponibile:
  // githubUrl: 'https://github.com/your-username',
  // githubLabel: 'github.com/your-username',
  cvDownloadUrl: 'assets/Alessandro_Ianniello_CV.pdf',
  cvFileName: 'Alessandro_Ianniello_CV.pdf',
  allRightsReserved: 'Tutti i diritti riservati',
  aboutParagraphs: [
    "Oltre all'esperienza professionale, coltivo un forte interesse per l'evoluzione delle tecnologie IT e per l'intero ciclo di vita delle applicazioni. Attualmente sto approfondendo containerizzazione, Kubernetes e tecnologie cloud-native, in preparazione alla certificazione CKAD, con particolare attenzione ai processi di deployment, scalabilità e orchestrazione dei servizi.",
    "Abituato a lavorare in team Agile, contribuisco alle diverse fasi del ciclo di vita del software, dall'analisi tecnica allo sviluppo, testing e manutenzione. Parallelamente, porto avanti progetti personali per sperimentare nuove tecnologie e consolidare le mie competenze nello sviluppo full stack, utilizzando Angular, .NET, React e Docker.",
  ],
  homeParagraphs: [
    "Sviluppo applicazioni web, anche in ambito enterprise, dal database all'interfaccia utente. Esploro continuamente nuove tecnologie e stack per migliorarmi costantemente e costruire software migliori.",
  ],
  highlights: [
    {
      title: 'Backend & REST API',
      description:
        'C#, .NET, ASP.NET Web API, architettura MVC, refactoring e manutenzione desktop in .NET Windows Forms.',
      icon: 'backend',
    },
    {
      title: 'Angular & UI Engineering',
      description:
        'Componenti modulari Angular & TypeScript, gestione dello stato con RxJS, Bootstrap e interfacce responsive da prototipi Figma.',
      icon: 'frontend',
    },
    {
      title: 'SQL Server & Dati',
      description:
        'Gestione database, scrittura di query T-SQL, operazioni CRUD, ottimizzazione delle query e integrazione dati con PowerApps.',
      icon: 'database',
    },
    {
      title: 'Ciclo di vita Agile & Supporto',
      description:
        'Analisi tecnica, testing, manutenzione correttiva ed evolutiva e gestione ticket IT tramite ServiceNow.',
      icon: 'agile',
    },
  ],
  languages: [
    { name: 'Italiano', level: 'Madrelingua' },
    { name: 'Inglese', level: 'B1' },
  ],
};

export const SKILL_CATEGORIES_IT: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Sviluppo Frontend',
    subtitle: 'Architettura a componenti, stato reattivo e UI responsive',
    icon: 'frontend',
    skills: [
      { name: 'Angular' },
      { name: 'TypeScript' },
      { name: 'JavaScript ES6+' },
      { name: 'RxJS' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Bootstrap' },
      { name: 'Tailwind CSS' },
      { name: 'Material UI' },
      { name: 'Responsive Design' },
      { name: 'React', tag: 'Basics' },
    ],
  },
  {
    id: 'backend',
    title: 'Sviluppo Backend',
    subtitle: 'Ecosistema Microsoft enterprise e ingegneria API',
    icon: 'backend',
    skills: [
      { name: 'C#' },
      { name: '.NET' },
      { name: '.NET Framework' },
      { name: 'ASP.NET Web API' },
      { name: 'REST API' },
      { name: 'Architettura MVC' },
      { name: 'Windows Forms' },
      { name: 'Debugging' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Modellazione relazionale, interrogazione e performance',
    icon: 'database',
    skills: [
      { name: 'SQL Server' },
      { name: 'T-SQL' },
      { name: 'Operazioni CRUD' },
      { name: 'Ottimizzazione query' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'DevOps & Cloud',
    subtitle: 'Containerizzazione, piattaforme cloud e controllo di versione',
    icon: 'cloud',
    skills: [{ name: 'Azure Cloud' }, { name: 'Docker' }, { name: 'Git' }],
  },
  {
    id: 'tools',
    title: 'Strumenti & Metodologie',
    subtitle: 'Ambienti di sviluppo, flussi di lavoro e strumenti enterprise',
    icon: 'tools',
    skills: [
      { name: 'Visual Studio' },
      { name: 'Visual Studio Code' },
      { name: 'ServiceNow' },
      { name: 'Microsoft PowerApps' },
      { name: 'Node.js' },
      { name: 'Prototipi Figma' },
      { name: 'Agile' },
      { name: 'Gestione ticket IT' },
      { name: 'Manutenzione correttiva ed evolutiva' },
    ],
  },
];

export const EXPERIENCE_LIST_IT: ExperienceItem[] = [
  {
    company: 'BETACOM srl',
    role: 'Software Developer',
    period: 'Giugno 2023 – Giugno 2026',
    summary:
      'Sviluppo e manutenzione di applicazioni web enterprise per importanti clienti nei settori automotive, aerospazio/difesa, media e manifattura industriale.',
    clients: ['Stellantis', 'Leonardo', 'RAI', 'SKF'],
    responsibilities: [
      'Sviluppo e manutenzione di applicazioni web enterprise full stack utilizzando Angular e .NET.',
      'Progettazione, implementazione e integrazione di REST API con ASP.NET Web API e C#.',
      'Debugging backend, refactoring e manutenzione correttiva/evolutiva su applicazioni web e desktop .NET Windows Forms.',
      'Gestione di database SQL Server, scrittura e ottimizzazione di query SQL per moduli enterprise.',
      'Realizzazione di interfacce frontend responsive con Angular, TypeScript, HTML5, CSS3 e Bootstrap, traducendo prototipi Figma in UI di produzione.',
      'Rilascio di nuove funzionalità su moduli enterprise esistenti e supporto ai flussi di integrazione dati tramite Microsoft PowerApps.',
      'Creazione di soluzioni di web scraping e testing automatizzato con Node.js.',
      'Gestione del supporto applicativo, analisi delle anomalie e risoluzione incidenti tramite ServiceNow, collaborando in team Agile tra analisi, sviluppo, testing e manutenzione.',
    ],
    technologies: [
      'C#',
      '.NET',
      'ASP.NET Web API',
      'Angular',
      'TypeScript',
      'SQL Server',
      'SQL',
      'Bootstrap',
      'HTML5 / CSS3',
      'Windows Forms',
      'Node.js',
      'PowerApps',
      'ServiceNow',
      'Figma',
      'REST API',
    ],
  },
];

// Aggiungi qui nuovi progetti; i campi opzionali githubUrl e liveDemoUrl vengono renderizzati automaticamente se presenti.
export const PROJECTS_LIST_IT: ProjectItem[] = [
  {
    id: 'dappump',
    title: 'DapPump Loyalty Portal',
    category: 'enterprise',
    shortDescription: 'Portale web e mobile per la gestione di installazioni e card fedeltà.',
    shortDescriptionAdditional:
      'Sviluppo del frontend Angular e TypeScript sopra servizi REST backend.',
    technologies: ['Angular', 'TypeScript', 'RxJS'],
    features: [
      'Implementazione di workflow CRUD per installazioni e card fedeltà',
      'Integrazione di scansione di codici a barre e QR code',
      'Strutturazione di componenti Angular modulari',
      'Gestione dello stato reattivo con RxJS',
    ],
  },
  {
    id: 'stellantis',
    title: 'Stellantis',
    category: 'enterprise',
    shortDescription: 'Gestione database e supporto backend per sistemi dei processi di vendita.',
    shortDescriptionAdditional:
      'Attività di gestione dati SQL Server e supporto tecnico agli utenti.',
    technologies: ['.NET', 'SQL Server', 'ServiceNow'],
    features: [
      'Sviluppo e manutenzione di query SQL',
      'Ottimizzazione dei database SQL utilizzati dai processi di vendita',
      'Manutenzione dei sistemi backend che gestiscono dati clienti e transazioni',
      'Gestione dei ticket di supporto tramite ServiceNow',
    ],
  },
  {
    id: 'skf',
    title: 'SKF Maintenance Module',
    category: 'enterprise',
    shortDescription:
      'Modulo di gestione della manutenzione per il tracciamento di interventi, stati e notifiche operative.',
    technologies: ['Angular', 'TypeScript'],
    features: [
      'Filtraggio degli interventi per data',
      'Gestione degli stati degli interventi',
      'Implementazione di un workflow di notifiche interattivo',
      'Sviluppo di componenti modal riutilizzabili per le operazioni di manutenzione',
    ],
  },
  {
    id: 'rai',
    title: 'RAI Sanremo Portal',
    category: 'enterprise',
    shortDescription:
      'Interfacce web responsive per il portale RAI Sanremo, implementate da prototipi Figma.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Realizzazione di layout responsive da prototipi Figma con HTML5 e CSS3',
      'Validazione della compatibilità cross-browser',
      'Garanzia di resa coerente su desktop, tablet e mobile',
    ],
  },
  {
    id: 'axium',
    title: 'Axium Compat Ella',
    category: 'enterprise',
    shortDescription: 'Applicazione desktop per il controllo di pompe mediche.',
    shortDescriptionAdditional: 'Contributo al debugging correttivo e alla manutenzione backend.',
    technologies: ['.NET', 'Windows Forms'],
    features: [
      'Analisi delle cause radice in un ambiente .NET Windows Forms',
      "Manutenzione del backend dell'applicazione",
      "Applicazione di correzioni all'applicazione desktop",
    ],
  },
  {
    id: 'mediobanca',
    title: 'Mediobanca',
    category: 'enterprise',
    shortDescription: 'Libreria software interna estesa con REST API ASP.NET.',
    technologies: ['.NET', 'ASP.NET', 'REST API'],
    features: [
      'Evoluzione dei componenti della libreria condivisa',
      'Progettazione e implementazione di REST API ASP.NET',
      'Preservazione della compatibilità con i sistemi interni esistenti',
    ],
  },
  {
    id: 'global-claims',
    title: 'Global Claims',
    category: 'enterprise',
    shortDescription:
      "Automazione di web scraping per l'estrazione e l'elaborazione di dati da piattaforme web.",
    technologies: [
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Playwright',
      'Chromium',
      'Sviluppo assistito da AI',
    ],
    features: [
      "Automazione delle interazioni browser e dell'estrazione dati con Playwright e Chromium",
      'Sviluppo di script di scraping e workflow di automazione in Node.js',
      'Elaborazione dei dati estratti con JavaScript e TypeScript',
      'Utilizzo di sviluppo assistito da AI',
    ],
  },
  {
    id: 'datingApp',
    title: 'DatingApp',
    category: 'independent',
    shortDescription: 'Applicazione dating full stack con frontend Angular e backend .NET.',
    shortDescriptionAdditional: "Progetto personale focalizzato sull'architettura end-to-end.",
    technologies: ['Angular', '.NET', 'Docker'],
    features: [
      'Sviluppo del frontend Angular',
      'Sviluppo del backend .NET',
      "Containerizzazione dell'applicazione con Docker",
    ],
  },
  {
    id: 'eCommerce',
    title: 'E-commerce App',
    category: 'independent',
    shortDescription: 'Applicazione e-commerce con frontend React e backend REST .NET.',
    shortDescriptionAdditional:
      'Progetto personale focalizzato su React e integrazione full stack.',
    technologies: ['React', '.NET', 'REST API'],
    features: [
      'Componentizzazione del frontend React',
      'Gestione dello stato client-side in React',
      'Integrazione con la REST API .NET',
    ],
  },
];

export const EDUCATION_LIST_IT: EducationItem[] = [
  {
    institution: 'Udemy',
    title: 'CKAD (Certified Kubernetes Application Developer)',
    type: 'certification',
    typeLabel: 'Corso / Preparazione Certificazione',
  },
  {
    institution: 'Betacom S.R.L',
    title: 'Academy .NET + Angular',
    type: 'academy',
    typeLabel: 'Academy Aziendale',
  },
  // {
  //   institution: 'Generation Italy',
  //   title: 'Junior .NET Developer',
  //   type: 'academy',
  //   typeLabel: 'Bootcamp',
  // },
  // {
  //   institution: 'AcademyQue',
  //   title: 'Full Stack Developer, Sviluppo Web App .NET',
  //   type: 'academy',
  //   typeLabel: 'Academy',
  // },
  // {
  //   institution: 'Istituto Volta',
  //   title: 'Programmatore Java',
  //   type: 'academy',
  //   typeLabel: 'Corso Tecnico',
  // },
  // {
  //   institution: 'TreeSchool',
  //   title: 'Java Developer',
  //   type: 'academy',
  //   typeLabel: 'Bootcamp',
  // },
  // {
  //   institution: 'ITIS A. Avogadro',
  //   title: 'Diploma di Perito Meccatronico',
  //   type: 'diploma',
  //   typeLabel: 'Diploma di Scuola Superiore',
  // },
];
