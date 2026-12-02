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
    'Beyond my professional experience, I have a strong interest in exploring emerging technologies across the IT landscape. I am currently deepening my knowledge of containerization, Kubernetes, and cloud-native technologies while preparing for the CKAD certification, focusing on how modern applications are deployed, scaled, and orchestrated.',
    'Accustomed to working in Agile teams, I contribute throughout the software development lifecycle, from technical analysis and development to testing and maintenance. Alongside my professional experience, I work on independent projects to strengthen my full-stack development skills and explore different technologies, including Angular, .NET, React, and Docker.',
  ],
  homeParagraphs: [
    'I build web applications, including enterprise ones, from the database to the UI. I keep exploring new tech stacks and emerging technologies to improve my skills and build better software.',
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
      { name: 'Tailwind CSS' },
      { name: 'Material UI' },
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
      { name: 'Cursor' },
      { name: 'SQL Server Management Studio' },
      { name: 'GitHub' },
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
      'REST API',
    ],
  },
];

// Add new projects here; optional githubUrl and liveDemoUrl render automatically when provided.
export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'dappump',
    title: 'DapPump Loyalty Portal',
    category: 'enterprise',
    shortDescription: 'Web and mobile portal for managing loyalty installations and cards.',
    shortDescriptionAdditional:
      'Developed the Angular and TypeScript frontend on top of backend REST services.',
    technologies: ['Angular', 'TypeScript', 'RxJS'],
    features: [
      'Implement CRUD workflows for installations and loyalty cards',
      'Integrate barcode and QR code scanning',
      'Structure modular Angular components',
      'Manage reactive state with RxJS',
    ],
  },
  {
    id: 'stellantis',
    title: 'Stellantis',
    category: 'enterprise',
    shortDescription: 'Database and backend support for sales-process systems.',
    shortDescriptionAdditional: 'Covered SQL Server data management and technical user support.',
    technologies: ['.NET', 'SQL Server', 'ServiceNow'],
    features: [
      'Develop and maintain SQL queries',
      'Optimize SQL databases used by sales processes',
      'Maintain backend systems handling customer and transaction data',
      'Manage support tickets through ServiceNow',
    ],
  },
  {
    id: 'skf',
    title: 'SKF Maintenance Module',
    category: 'enterprise',
    shortDescription:
      'Maintenance management module for tracking interventions, statuses, and operational notifications.',
    technologies: ['Angular', 'TypeScript'],
    features: [
      'Filter interventions by date',
      'Manage intervention statuses',
      'Implement an interactive notification workflow',
      'Build reusable modal components for maintenance operations',
    ],
  },
  {
    id: 'rai',
    title: 'RAI Sanremo Portal',
    category: 'enterprise',
    shortDescription:
      'Responsive web interfaces for the RAI Sanremo portal, implemented from Figma prototypes.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Build responsive layouts from Figma prototypes with HTML5 and CSS3',
      'Validate cross-browser compatibility',
      'Ensure consistent rendering on desktop, tablet, and mobile',
    ],
  },
  {
    id: 'axium',
    title: 'Axium Compat Ella',
    category: 'enterprise',
    shortDescription: 'Desktop application for medical pump control.',
    shortDescriptionAdditional: 'Contributed corrective debugging and backend maintenance.',
    technologies: ['.NET', 'Windows Forms'],
    features: [
      'Analyze root causes in a .NET Windows Forms environment',
      'Maintain the application backend',
      'Apply corrective fixes to the desktop application',
    ],
  },
  {
    id: 'mediobanca',
    title: 'Mediobanca',
    category: 'enterprise',
    shortDescription: 'Internal software library extended with ASP.NET REST APIs.',
    technologies: ['.NET', 'ASP.NET', 'REST API'],
    features: [
      'Evolve shared library components',
      'Design and implement ASP.NET REST APIs',
      'Preserve backward compatibility with existing internal systems',
    ],
  },
  {
    id: 'global-claims',
    title: 'Global Claims',
    category: 'enterprise',
    shortDescription:
      'Web scraping automation that extracts and processes data from web platforms.',
    technologies: [
      'JavaScript',
      'TypeScript',
      'Node.js',
      'Playwright',
      'Chromium',
      'AI-Assisted Development',
    ],
    features: [
      'Automate browser interactions and data extraction with Playwright and Chromium',
      'Build scraping scripts and automation workflows in Node.js',
      'Process extracted data with JavaScript and TypeScript',
      'Use AI-assisted development',
    ],
  },
  {
    id: 'datingApp',
    title: 'DatingApp',
    category: 'independent',
    shortDescription: 'Full stack dating application with an Angular frontend and a .NET backend.',
    shortDescriptionAdditional: 'Personal project focused on end-to-end architecture.',
    technologies: ['Angular', '.NET', 'Docker'],
    features: [
      'Develop the Angular frontend',
      'Develop the .NET backend',
      'Containerize the application with Docker',
    ],
  },
  {
    id: 'eCommerce',
    title: 'E-commerce App',
    category: 'independent',
    shortDescription: 'E-commerce application with a React frontend and a .NET REST backend.',
    shortDescriptionAdditional: 'Personal project focused on React and full stack integration.',
    technologies: ['React', '.NET', 'REST API'],
    features: [
      'Componentize the React frontend',
      'Manage client-side state in React',
      'Integrate the .NET REST API',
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
  // {
  //   institution: 'Generation Italy',
  //   title: 'Junior .NET Developer',
  //   type: 'academy',
  //   typeLabel: 'Bootcamp',
  // },
  // {
  //   institution: 'AcademyQue',
  //   title: 'Full Stack Developer, .NET Web App Development',
  //   type: 'academy',
  //   typeLabel: 'Academy',
  // },
  // {
  //   institution: 'Istituto Volta',
  //   title: 'Java Programmer',
  //   type: 'academy',
  //   typeLabel: 'Technical Course',
  // },
  // {
  //   institution: 'TreeSchool',
  //   title: 'Java Developer',
  //   type: 'academy',
  //   typeLabel: 'Bootcamp',
  // },
  // {
  //   institution: 'ITIS A. Avogadro',
  //   title: 'Mechatronics Technician Diploma',
  //   type: 'diploma',
  //   typeLabel: 'High School Diploma',
  // },
];
