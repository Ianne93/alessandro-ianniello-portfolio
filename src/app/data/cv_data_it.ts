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
    'Oltre alla mia esperienza professionale, sono appassionato nell\'esplorare il panorama IT a 360 gradi. Attualmente sto ampliando le mie competenze su containerizzazione, Kubernetes e tecnologie cloud-native, preparandomi per la certificazione CKAD. Mi piace approfondire come le applicazioni vengono progettate, distribuite, scalate e gestite negli ambienti moderni, con l\'obiettivo di sviluppare una visione completa dell\'ingegneria del software e delle infrastrutture IT.',
    'Abituato a lavorare in team Agile, contribuisco a ogni fase del ciclo di vita del software: analisi tecnica, sviluppo, testing e manutenzione. Parallelamente all\'attività enterprise, sto consolidando le mie competenze di architettura end-to-end e cloud-native attraverso progetti indipendenti con Angular, .NET, Docker e React.',
  ],
  homeParagraphs: [
    'Sono un Full Stack Developer appassionato di tecnologia e ingegneria del software. Mi piace costruire soluzioni affidabili, risolvere problemi complessi ed esplorare diversi ambiti dell\'IT, dallo sviluppo applicativo alle infrastrutture fino alle tecnologie emergenti. Con un background in C#, .NET, Angular e SQL Server, aggiorno costantemente le mie competenze, affrontando nuove sfide per crescere sia dal punto di vista tecnico che professionale.',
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
      { name: 'Responsive Design' },
      { name: 'React', tag: 'Base' },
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
    id: 'intelligent-sales-assistant',
    title: 'Intelligent Sales Assistant',
    category: 'enterprise',
    categoryLabel: 'Progetto Enterprise',
    shortDescription:
      'Applicazione web full stack realizzata per un assistente virtuale alle vendite con integrazione di dati vocali tramite REST API.',
    technologies: ['Angular', '.NET', 'REST API'],
    features: [
      'Interfaccia web full stack per assistente virtuale alle vendite',
      'Integrazione di dati vocali tramite endpoint REST API backend',
      'Comunicazione end-to-end tra frontend Angular e backend .NET',
    ],
  },
  {
    id: 'dappump-loyalty-portal',
    title: 'DapPump Loyalty Portal',
    category: 'enterprise',
    categoryLabel: 'Progetto Enterprise',
    shortDescription:
      'Portale loyalty enterprise per la gestione CRUD di installazioni e carte fedeltà supportato da servizi REST.',
    technologies: ['Angular', 'TypeScript', 'RxJS'],
    features: [
      'Flussi CRUD completi per installazioni e carte fedeltà',
      'Integrazione con servizi backend REST',
      'Componenti frontend modulari Angular e gestione reattiva dello stato con RxJS',
    ],
  },
  {
    id: 'skf-maintenance-module',
    title: 'Modulo Manutenzione SKF',
    category: 'enterprise',
    categoryLabel: 'Progetto Enterprise',
    shortDescription:
      'Modulo di gestione della manutenzione progettato per tracciare interventi, stati di avanzamento e notifiche operative.',
    technologies: ['Angular', 'TypeScript'],
    features: [
      'Filtraggio per data e gestione dello stato degli interventi',
      'Flusso di notifiche interattivo',
      'Componenti modali riutilizzabili per le operazioni di manutenzione',
    ],
  },
  {
    id: 'rai-sanremo-portal',
    title: 'Portale RAI Sanremo',
    category: 'enterprise',
    categoryLabel: 'Progetto Enterprise',
    shortDescription:
      'Interfacce web responsive sviluppate a partire da prototipi Figma con forte attenzione alla coerenza UX/UI tra dispositivi.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Layout responsive fedeli al pixel realizzati da prototipi Figma',
      'Validazione della compatibilità cross-browser',
      'Rendering coerente su viewport desktop, tablet e mobile',
    ],
  },
  {
    id: 'axium-compat-ella',
    title: 'Axium Compat Ella',
    category: 'enterprise',
    categoryLabel: 'Progetto Enterprise',
    shortDescription:
      'Debugging correttivo e manutenzione backend per un\'applicazione desktop dedicata al controllo di pompe medicali.',
    technologies: ['.NET', 'Windows Forms'],
    features: [
      'Analisi e debugging delle cause radice in ambiente .NET Windows Forms',
      'Manutenzione per la stabilità e l\'affidabilità del backend',
      'Risoluzione mirata di anomalie su flussi desktop critici',
    ],
  },
  {
    id: 'mediobanca-internal-library',
    title: 'Mediobanca',
    category: 'enterprise',
    categoryLabel: 'Progetto Enterprise',
    shortDescription:
      'Manutenzione evolutiva e implementazione di REST API all\'interno di una libreria software enterprise interna.',
    technologies: ['.NET', 'ASP.NET', 'REST API'],
    features: [
      'Manutenzione evolutiva su componenti condivisi di libreria enterprise',
      'Progettazione e implementazione di REST API in ASP.NET',
      'Integrazione retrocompatibile con i sistemi interni esistenti',
    ],
  },
  {
    id: 'global-claims',
    title: 'Global Claims',
    category: 'enterprise',
    categoryLabel: 'Progetto Enterprise',
    shortDescription:
      'Sviluppo di soluzioni automatizzate di web scraping per estrarre ed elaborare dati da piattaforme web, sfruttando l\'automazione del browser e lo sviluppo assistito da AI.',
    technologies: [
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Playwright',
      'Chromium',
      'Sviluppo AI-Assisted',
    ],
    features: [
      'Interazioni browser automatizzate ed estrazione dati web con Playwright e Chromium',
      'Sviluppo di script di scraping e flussi di automazione con Node.js',
      'Estrazione ed elaborazione dati con JavaScript e TypeScript',
      'Sviluppo assistito da AI per ottimizzare i flussi di automazione e accelerare l\'implementazione',
    ],
  },
  {
    id: 'fullstack-angular-dotnet-docker',
    title: 'Applicazione Web Full Stack',
    category: 'independent',
    categoryLabel: 'Progetto Indipendente',
    shortDescription:
      'Applicazione full stack indipendente realizzata per consolidare l\'architettura end-to-end, l\'integrazione Angular + .NET e il deployment containerizzato.',
    technologies: ['Angular', '.NET', 'Docker'],
    features: [
      'Frontend Angular abbinato a un backend .NET strutturato',
      'Containerizzazione con Docker per un deployment riproducibile',
      'Focus su un\'architettura applicativa end-to-end pulita',
    ],
  },
  {
    id: 'personal-react-dotnet',
    title: 'Progetto Personale React + .NET',
    category: 'independent',
    categoryLabel: 'Progetto Indipendente (In Corso)',
    shortDescription:
      'Progetto indipendente in fase iniziale volto ad ampliare le competenze su React consolidando al contempo l\'integrazione full stack con un backend REST .NET.',
    technologies: ['React', '.NET', 'REST API'],
    features: [
      'Componentizzazione frontend e gestione dello stato lato client in React',
      'Integrazione REST API con un servizio backend .NET',
      'Esplorazione pratica di pattern full stack cross-framework',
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
  {
    institution: 'Generation Italy',
    title: 'Junior .NET Developer',
    type: 'academy',
    typeLabel: 'Bootcamp',
  },
  {
    institution: 'AcademyQue',
    title: 'Full Stack Developer, Sviluppo Web App .NET',
    type: 'academy',
    typeLabel: 'Academy',
  },
  {
    institution: 'Istituto Volta',
    title: 'Programmatore Java',
    type: 'academy',
    typeLabel: 'Corso Tecnico',
  },
  {
    institution: 'TreeSchool',
    title: 'Java Developer',
    type: 'academy',
    typeLabel: 'Bootcamp',
  },
  {
    institution: 'ITIS A. Avogadro',
    title: 'Diploma di Perito Meccatronico',
    type: 'diploma',
    typeLabel: 'Diploma di Scuola Superiore',
  },
];