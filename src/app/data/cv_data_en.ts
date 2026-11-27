import {
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  SkillCategory,
} from '../models/portfolio.model';

export const PROFILE_DATA: ProfileData = {
  name: 'Alessandro Ianniello',
  initials: 'AI',
  roleTitle: 'Full Stack Developer | .NET & Angular',
  role: 'Full Stack Developer',
  tagline:
    'Full Stack Developer with 3 years of experience building and maintaining enterprise web applications in Microsoft and Angular ecosystems — from REST APIs and SQL Server optimization to responsive UI delivery.',
  location: 'Turin, Italy',
  email: 'alessandro.ianniello@hotmail.it',
  linkedinUrl: 'https://www.linkedin.com/in/a-ianniello',
  linkedinLabel: 'linkedin.com/in/a-ianniello',
  telephone: '+39 347 83 69 205',
  // Add GitHub URL here when available:
  // githubUrl: 'https://github.com/your-username',
  // githubLabel: 'github.com/your-username',
  cvDownloadUrl: 'assets/Alessandro_Ianniello_CV.pdf',
  cvFileName: 'Alessandro_Ianniello_CV.pdf',
  allRightsReserved: 'All Rights Reserved',
  aboutParagraphs: [
    'Beyond my professional experience, I am passionate about exploring the broader IT landscape. I am currently expanding my knowledge of containerization, Kubernetes and cloud-native technologies, working towards the CKAD certification. I enjoy learning how applications are built, deployed, scaled and managed in modern environments, with the goal of developing a well-rounded understanding of software engineering and IT infrastructure.',
    'Experienced working within Agile teams, I contribute across every phase of the software lifecycle: technical analysis, development, testing, and maintenance. Alongside my enterprise work, I am consolidating my end-to-end architecture and cloud-native skills through independent projects with Angular, .NET, Docker, and React.',
  ],
  homeParagraphs: [
    'I am a Full Stack Developer passionate about technology and software engineering. I enjoy building reliable solutions, solving complex problems and exploring different areas of IT, from application development to infrastructure and emerging technologies. With a background in C#, .NET, Angular and SQL Server, I\'m constantly expanding my knowledge, embracing new challenges and looking for ways to grow both technically and professionally.'
  ],
  highlights: [
    {
      title: 'Backend & REST APIs',
      description:
        'C#, .NET, ASP.NET Web API, MVC architecture, refactoring, and desktop maintenance in .NET Windows Forms.',
      icon: 'backend',
    },
    {
      title: 'Angular & UI Engineering',
      description:
        'Modular Angular & TypeScript components, RxJS state flows, Bootstrap, and responsive interfaces from Figma prototypes.',
      icon: 'frontend',
    },
    {
      title: 'SQL Server & Data',
      description:
        'Database management, T-SQL query writing, CRUD operations, query optimization, and PowerApps data integration.',
      icon: 'database',
    },
    {
      title: 'Agile Lifecycle & Support',
      description:
        'Technical analysis, testing, corrective and evolutive maintenance, and IT ticket management via ServiceNow.',
      icon: 'agile',
    },
  ],
  languages: [
    { name: 'Italian', level: 'Native' },
    { name: 'English', level: 'B1' },
  ],  
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Component architecture, reactive state & responsive UI',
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
      { name: 'React', tag: 'Basics' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Enterprise Microsoft ecosystem & API engineering',
    icon: 'backend',
    skills: [
      { name: 'C#' },
      { name: '.NET' },
      { name: '.NET Framework' },
      { name: 'ASP.NET Web API' },
      { name: 'REST API' },
      { name: 'MVC Architecture' },
      { name: 'Windows Forms' },
      { name: 'Debugging' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    subtitle: 'Relational modeling, querying & performance',
    icon: 'database',
    skills: [
      { name: 'SQL Server' },
      { name: 'T-SQL' },
      { name: 'CRUD Operations' },
      { name: 'Query Optimization' },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'DevOps & Cloud',
    subtitle: 'Containerization, cloud platforms & version control',
    icon: 'cloud',
    skills: [{ name: 'Azure Cloud' }, { name: 'Docker' }, { name: 'Git' }],
  },
  {
    id: 'tools',
    title: 'Tools & Methodologies',
    subtitle: 'Development environments, workflow & enterprise tooling',
    icon: 'tools',
    skills: [
      { name: 'Visual Studio' },
      { name: 'Visual Studio Code' },
      { name: 'ServiceNow' },
      { name: 'Microsoft PowerApps' },
      { name: 'Node.js' },
      { name: 'Figma Prototypes' },
      { name: 'Agile' },
      { name: 'IT Ticket Management' },
      { name: 'Corrective & Evolutive Maintenance' },
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    company: 'BETACOM srl',
    role: 'Software Developer',
    period: 'June 2023 – June 2026',
    summary:
      'Development and maintenance of enterprise web applications for major enterprise clients across automotive, aerospace/defense, media, and industrial manufacturing.',
    clients: ['Stellantis', 'Leonardo', 'RAI', 'SKF'],
    responsibilities: [
      'Developed and maintained full stack enterprise web applications using Angular and .NET.',
      'Designed, implemented, and integrated REST APIs with ASP.NET Web API and C#.',
      'Performed backend debugging, refactoring, and corrective/evolutive maintenance across web and .NET Windows Forms desktop applications.',
      'Managed SQL Server databases, writing and optimizing SQL queries for enterprise modules.',
      'Built responsive frontend interfaces with Angular, TypeScript, HTML5, CSS3, and Bootstrap, translating Figma prototypes into production UI.',
      'Delivered new features on existing enterprise modules and supported data integration workflows via Microsoft PowerApps.',
      'Created web scraping and automated testing solutions with Node.js.',
      'Managed application support, issue analysis, and incident resolution via ServiceNow while collaborating in Agile teams across analysis, development, testing, and maintenance.',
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
      'REST API'
    ],
  },
];

// Add new projects here; optional githubUrl and liveDemoUrl render automatically when provided.
export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'intelligent-sales-assistant',
    title: 'Intelligent Sales Assistant',
    category: 'enterprise',
    categoryLabel: 'Enterprise Key Project',
    shortDescription:
      'Full stack web application built for a virtual sales assistant featuring voice data integration through REST APIs.',
    technologies: ['Angular', '.NET', 'REST API'],
    features: [
      'Virtual sales assistant full stack web interface',
      'Voice data integration via backend REST API endpoints',
      'End-to-end Angular frontend and .NET backend communication',
    ],
  },
  {
    id: 'dappump-loyalty-portal',
    title: 'DapPump Loyalty Portal',
    category: 'enterprise',
    categoryLabel: 'Enterprise Key Project',
    shortDescription:
      'Enterprise loyalty portal enabling CRUD management for installations and loyalty cards backed by REST services.',
    technologies: ['Angular', 'TypeScript', 'RxJS'],
    features: [
      'Full CRUD workflows for installations and loyalty cards',
      'Integration with backend REST services',
      'Modular Angular frontend component and reactive RxJS state management',
    ],
  },
  {
    id: 'skf-maintenance-module',
    title: 'SKF Maintenance Module',
    category: 'enterprise',
    categoryLabel: 'Enterprise Key Project',
    shortDescription:
      'Maintenance management module designed to track interventions, statuses, and operational notifications.',
    technologies: ['Angular', 'TypeScript'],
    features: [
      'Date-based filtering and intervention status management',
      'Interactive notifications workflow',
      'Reusable modal components for maintenance operations',
    ],
  },
  {
    id: 'rai-sanremo-portal',
    title: 'RAI Sanremo Portal',
    category: 'enterprise',
    categoryLabel: 'Enterprise Key Project',
    shortDescription:
      'Responsive web interfaces translated from Figma prototypes with strong focus on UX/UI consistency across devices.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Pixel-accurate responsive layouts built from Figma prototypes',
      'Cross-browser compatibility validation',
      'Consistent rendering across desktop, tablet, and mobile viewports',
    ],
  },
  {
    id: 'axium-compat-ella',
    title: 'Axium Compat Ella',
    category: 'enterprise',
    categoryLabel: 'Enterprise Key Project',
    shortDescription:
      'Corrective debugging and backend maintenance for a desktop application supporting medical pump control.',
    technologies: ['.NET', 'Windows Forms'],
    features: [
      'Root-cause debugging in a .NET Windows Forms environment',
      'Backend stability and reliability maintenance',
      'Targeted issue resolution on critical desktop workflows',
    ],
  },
  {
    id: 'mediobanca-internal-library',
    title: 'Mediobanca',
    category: 'enterprise',
    categoryLabel: 'Enterprise Key Project',
    shortDescription:
      'Evolutive maintenance and REST API implementation within an internal enterprise software library.',
    technologies: ['.NET', 'ASP.NET', 'REST API'],
    features: [
      'Evolutive maintenance on shared enterprise library components',
      'ASP.NET REST API design and implementation',
      'Backward-compatible integration with existing internal systems',
    ],
  },
  {
    id: 'global-claims',
    title: 'Global Claims',
    category: 'enterprise',
    categoryLabel: 'Enterprise Key Project',
    shortDescription:
      'Development of automated web scraping solutions to extract and process data from web platforms, leveraging browser automation and AI-assisted development.',
    technologies: [
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Playwright',
      'Chromium',
      'AI-Assisted Development',
    ],
    features: [
      'Automated browser interactions and web data extraction using Playwright and Chromium',
      'Development of scraping scripts and automation workflows with Node.js',
      'Data extraction and processing using JavaScript and TypeScript',
      'AI-assisted development to improve automation workflows and accelerate implementation',
    ],
  },

  {
    id: 'fullstack-angular-dotnet-docker',
    title: 'Full Stack Web Application',
    category: 'independent',
    categoryLabel: 'Independent Project',
    shortDescription:
      'Independent full stack application built to consolidate end-to-end architecture, Angular + .NET integration, and containerized deployment.',
    technologies: ['Angular', '.NET', 'Docker'],
    features: [
      'Angular frontend paired with a structured .NET backend',
      'Docker containerization for reproducible deployment',
      'Focus on clean end-to-end application architecture',
    ],
  },
  {
    id: 'personal-react-dotnet',
    title: 'Personal React + .NET Project',
    category: 'independent',
    categoryLabel: 'Independent Project (In Progress)',
    shortDescription:
      'Early-stage independent project expanding React proficiency while consolidating full stack integration with a .NET REST backend.',
    technologies: ['React', '.NET', 'REST API'],
    features: [
      'Frontend componentization and client-side state management in React',
      'REST API integration with a .NET backend service',
      'Hands-on exploration of cross-framework full stack patterns',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: 'Udemy',
    title: 'CKAD (Certified Kubernetes Application Developer)',
    type: 'certification',
    typeLabel: 'Course / Certification Prep',
  },
  {
    institution: 'Betacom S.R.L',
    title: '.NET + Angular Academy',
    type: 'academy',
    typeLabel: 'Corporate Academy',
  },
  {
    institution: 'Generation Italy',
    title: 'Junior .NET Developer',
    type: 'academy',
    typeLabel: 'Bootcamp',
  },
  {
    institution: 'AcademyQue',
    title: 'Full Stack Developer, .NET Web App Development',
    type: 'academy',
    typeLabel: 'Academy',
  },
  {
    institution: 'Istituto Volta',
    title: 'Java Programmer',
    type: 'academy',
    typeLabel: 'Technical Course',
  },
  {
    institution: 'TreeSchool',
    title: 'Java Developer',
    type: 'academy',
    typeLabel: 'Bootcamp',
  },
  {
    institution: 'ITIS A. Avogadro',
    title: 'Mechatronics Technician Diploma',
    type: 'diploma',
    typeLabel: 'High School Diploma',
  },
];
