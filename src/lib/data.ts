import { PortfolioData } from '@/types';

export const portfolioData: PortfolioData = {
  personal: {
    name: 'Mahipas A Renush',
    title: 'Senior Frontend Engineer',
    subtitle: 'UI Platform Architect',
    email: 'mahipas.renush@gmail.com',
    phone: '+91-9488133181',
    location: 'Chennai, India',
    availability: 'Open to Remote, Hybrid, or Onsite',
    summary:
      'Lead Frontend Engineer with 9+ years experience in building high-performance, customer-facing enterprise web applications using React and TypeScript. Proven track record managing cross-functional teams of up to 14 engineers, architecting UI platforms across 5+ applications, and delivering 35% bundle reduction with 23% faster page loads. Expert in scalable Micro-Frontend systems, enterprise Design Systems, Web Content Accessibility Guidelines (WCAG 2.1 AA), and modern AI workflow integrations including LLMs, RAG, and MCP.',
    socials: [
      {
        platform: 'github',
        url: 'https://github.com/MahiRenush',
        label: 'GitHub',
      },
      {
        platform: 'linkedin',
        url: 'https://linkedin.com/in/crazy-dev',
        label: 'LinkedIn',
      },
      {
        platform: 'email',
        url: 'mailto:mahipas.renush@gmail.com',
        label: 'Email',
      },
      {
        platform: 'phone',
        url: 'tel:+919488133181',
        label: 'Phone',
      },
    ],
  },

  skills: [
    {
      category: 'Languages & Frameworks',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript (ES6+)',
        'TypeScript',
        'React.js',
        'Next.js',
        'Angular',
        'Node.js',
        'Express.js',
        'Electron.js',
        'React Native',
      ],
    },
    {
      category: 'Architecture & Tools',
      items: [
        'Micro-Frontends',
        'Module Federation',
        'Single Page Applications (SPA)',
        'Progressive Web Apps (PWA)',
        'Server-Side Rendering (SSR)',
        'Webpack',
        'Vite',
        'Babel',
        'Git',
        'Lighthouse',
      ],
    },
    {
      category: 'Styling',
      items: [
        'SCSS',
        'SASS',
        'Material UI',
        'Ant Design',
        'Styled Components',
        'Tailwind CSS',
        'Flexbox',
        'Grid',
        'Responsive Design',
      ],
    },
    {
      category: 'Design Systems',
      items: [
        'Atomic Design',
        'Design Tokens',
        'Storybook',
        'Figma',
        'Component Libraries',
        'Multi-Brand Theming',
      ],
    },
    {
      category: 'Performance',
      items: [
        'Core Web Vitals',
        'Code Splitting',
        'Tree Shaking',
        'Lazy Loading',
        'Memoization',
        'Virtualization',
        'IndexedDB',
      ],
    },
    {
      category: 'State Management & DB',
      items: [
        'React Context API',
        'Redux',
        'TanStack Query',
        'Reactive Variables',
        'MongoDB',
        'DynamoDB',
      ],
    },
    {
      category: 'Accessibility',
      items: [
        'WCAG 2.1 AA',
        'ARIA Roles',
        'Keyboard Navigation',
        'Focus Management',
        'Screen Reader Optimization',
      ],
    },
    {
      category: 'Testing',
      items: [
        'Jest',
        'React Testing Library',
        'Vitest',
        'Playwright',
        'Cypress',
        'Unit Testing',
        'Integration Testing',
        'E2E Testing',
      ],
    },
    {
      category: 'APIs & Data',
      items: [
        'GraphQL',
        'Apollo Client',
        'REST APIs',
        'WebSockets',
        'Real-Time Data',
        'API Caching Strategies',
      ],
    },
    {
      category: 'Cloud & DevOps',
      items: [
        'AWS',
        'CloudFront',
        'S3',
        'Lambda',
        'Amplify',
        'Docker',
        'Kubernetes',
        'GitHub Actions',
        'CI/CD',
        'Linux',
      ],
    },
    {
      category: 'Monitoring',
      items: [
        'Datadog',
        'Splunk',
        'Prometheus',
        'Grafana',
        'Application Performance Monitoring',
      ],
    },
    {
      category: 'Security',
      items: [
        'JWT Authentication',
        'Single Sign-On (SSO)',
        'CORS',
        'XSS Prevention',
        'Snyk',
        'Checkmarx',
        'Whitesource',
      ],
    },
    {
      category: 'AI Tools',
      items: [
        'GitHub Copilot',
        'Cursor',
        'Claude',
        'LLM Integration',
        'Conversational Interfaces',
        'RAG-based Applications',
      ],
    },
  ],

  experience: [
    {
      id: 'comcast-senior',
      company: 'Comcast',
      location: 'Chennai, India (Remote)',
      role: 'Senior Frontend Engineer / UI Platform Engineer',
      level: 'Development Engineer 3',
      period: 'September 2022 – Present',
      teamSize: 'Team of 8 Engineers',
      context: 'Consumer-facing media platform • 600,000+ daily requests',
      highlights: [
        {
          category: 'Design System & Architecture',
          items: [
            'Engineered an enterprise Design System as versioned NPM package using Atomic Design, Storybook, Styled Components, and design tokens. Adopted across 5+ applications by 10+ engineers.',
            'Introduced Micro-Frontend architecture using Webpack Module Federation, reducing deployment time by 40%.',
            'Created 25+ reusable UI components: hierarchical trees, drag-drop galleries, resizable layouts, and accessible form frameworks.',
            'Partnered with UX designers through Figma workflows, translating design specifications into production code.',
            'Designed embeddable SDK framework enabling 8 third-party integrations via secure iframe deployments.',
          ],
        },
        {
          category: 'Performance & SEO',
          items: [
            'Achieved 35% bundle reduction and 23% faster loads by optimizing builds: Vite for Editorial CMS (greenfield), Webpack for CVP Console (legacy).',
            'Resolved 2,000+ record rendering bottleneck using batched API orchestration and IndexedDB caching.',
            'Reduced API traffic by 18% through Apollo Client caching and reactive variables.',
            'Rewrote file upload system using worker pool model. Throughput improved 20%, saving editors 2.5 hours daily.',
            'Applied SEO best practices: server-side rendering, meta tags, structured data, and semantic HTML.',
          ],
        },
        {
          category: 'AI & Machine Learning Integration',
          items: [
            'Developed voice-enabled search using Web Speech API, AWS Lambda, and Electron desktop application.',
            'Created RAG-based documentation tool for querying technical documentation through natural language.',
            'Executed Agentic AI workflows using MCP architecture for automated multi-step task execution.',
            'Leverage GitHub Copilot, Cursor, and Claude daily for development acceleration and code reviews.',
          ],
        },
        {
          category: 'Real-Time Systems, Quality & Security',
          items: [
            'Established WebSocket real-time updates for live dashboard data synchronization and notifications.',
            'Ensured WCAG 2.1 AA compliance with keyboard navigation, ARIA roles, and focus management.',
            'Configured testing standards with Jest, React Testing Library, Vitest, and Playwright across 200+ components.',
            'Architected Single Sign-On authentication with JWT lifecycle management and silent token refresh.',
            'Remediated 15+ security vulnerabilities (SSRF, CORS, XSS) identified by Snyk, Whitesource, and Checkmarx.',
          ],
        },
        {
          category: 'Technical Leadership',
          items: [
            'Mentored 7 engineers through code reviews, pair programming, and architecture discussions.',
            'Managed sprint planning, roadmap prioritization, stakeholder demos, and release approval authority.',
            'Documented architecture decisions using ADRs and facilitated design review sessions.',
            'Conducted 30+ technical interviews for frontend engineering positions.',
          ],
        },
      ],
    },
    {
      id: 'comcast-mid',
      company: 'Comcast',
      location: 'Chennai, India (Remote)',
      role: 'Frontend Engineer',
      level: 'Development Engineer 2',
      period: 'April 2020 – September 2022',
      teamSize: 'Team of 11 Engineers',
      context: 'CVP Console: Video Ingestion, Transcoding, Publishing',
      highlights: [
        {
          category: 'Development & Migration',
          items: [
            'Owned end-to-end feature development for dedicated module from design handoff to production deployment.',
            'Migrated Adobe Flash platform to React and Next.js with SSR and PWA, reducing load times by 50%.',
            'Delivered and optimized 15+ React components with GraphQL and REST API integration.',
            'Orchestrated state management using Context API and Redux across multi-step workflows.',
            'Constructed dashboard views for large datasets with pagination, skeleton loaders, and list virtualization.',
            'Made components accessible per WCAG 2.1 AA with keyboard support and ARIA labels.',
            'Contributed to low-level design discussions, sprint planning, code reviews, and production triage.',
            'Authored unit and integration tests using Jest and React Testing Library for critical user flows.',
          ],
        },
      ],
    },
    {
      id: 'wipro-bz',
      company: 'Wipro (B&Z Ecommerce)',
      location: 'Chennai, India',
      role: 'Web UI / UX Developer',
      period: 'July 2019 – April 2020',
      highlights: [
        {
          category: 'E-commerce Development',
          items: [
            'Drove React SPA and PWA development for fashion e-commerce platform with Stripe payment integration.',
            'Reduced bounce rate by 40% and increased conversions by 25% through UX redesign.',
            'Coordinated 3 client projects with Figma-based design and dynamic form configurations.',
            'Crafted data visualizations using D3.js, Material UI, SCSS, and responsive design patterns.',
            'Deployed pagination, filtering, and bulk operations for large order datasets (50,000+ records).',
          ],
        },
      ],
    },
    {
      id: 'wipro-nokia',
      company: 'Wipro (Nokia)',
      location: 'Chennai, India',
      role: 'Project Engineer',
      period: 'March 2017 – July 2019',
      highlights: [
        {
          category: 'Network Device Interfaces',
          items: [
            'Constructed web interfaces for Photonic Service Switch network devices using HTML, CSS, JavaScript.',
            'Guided Angular and React migration from legacy XML/XSL templates, improving maintainability by 60%.',
            'Enhanced performance by removing jQuery dependencies and optimizing bundle size by 30%.',
            'Contributed to security hardening efforts and documented cross-team adoption standards.',
          ],
        },
      ],
    },
  ],

  projects: [
    {
      id: 'search-engine',
      title: 'Enterprise Search Engine',
      year: '2024',
      description:
        'Full-text search platform using Golang for web indexing and crawling.',
      highlights: [
        'Developed a full-text search platform using Golang for web indexing and crawling.',
        'Extended with a React browser extension enabling enterprise-wide document search across 10,000+ pages.',
      ],
      tech: ['Golang', 'React', 'Browser Extensions', 'Full-Text Search'],
    },
    {
      id: 'collaborator-portal',
      title: 'Collaborator Portal',
      year: '2023',
      description:
        'Multi-team collaboration tool with JIRA integration supporting 50+ users.',
      highlights: [
        'Multi-team collaboration tool with JIRA integration supporting 50+ users.',
        'Hosted on AWS Amplify with AppSync GraphQL and Cognito authentication.',
      ],
      tech: ['React', 'AWS Amplify', 'AppSync', 'GraphQL', 'Cognito'],
    },
  ],

  awards: [
    { title: 'Top Performer Award, Comcast Web Systems', year: '2024' },
    { title: 'AI Hackathon Runner-Up', year: '2024' },
    { title: 'Promoted DE2 to DE3', year: '2022' },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering',
      institution: 'Jeppiaar SRR Engineering College',
      location: 'Chennai',
      period: 'August 2012 – June 2016',
      score: 'GPA: 8.01 / 10.0',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'CK School HMS',
      location: 'Cuddalore',
      period: '2012',
      score: 'Score: 91.83%',
    },
  ],
};

// Key metrics for highlighting
export const keyMetrics = [
  { value: '9+', label: 'Years Experience' },
  { value: '14', label: 'Engineers Managed' },
  { value: '35%', label: 'Bundle Reduction' },
  { value: '600K+', label: 'Daily Requests' },
  { value: '5+', label: 'Apps Architected' },
  { value: '30+', label: 'Interviews Conducted' },
];

// Featured achievements for hero section
export const featuredAchievements = [
  'Architected UI platforms across 5+ enterprise applications',
  'Led cross-functional teams of up to 14 engineers',
  'Delivered 35% bundle reduction with 23% faster page loads',
  'Built RAG-based AI tools and MCP workflows',
  'Ensured WCAG 2.1 AA accessibility compliance',
];
