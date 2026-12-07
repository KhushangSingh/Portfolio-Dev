/**
 * Khushang Singh: Single Source of Truth Portfolio Data
 * Zero duplicated facts across sections:
 * - CGPA & Degree appear strictly in Education.
 * - GitHub commit total appears strictly in GitHub Activity.
 * - GATE CSE qualification appears as a concise line in About.
 * - Each certificate renders as its own entry in Credentials.
 */

export const PROFILE = {
  name: 'Khushang Singh',
  brand: 'khushang.dev',
  subtitle: 'Software Developer',
  bio: 'Building scalable web applications, open-source developer tools and AI-integrated products with UI/UX and product craftsmanship as an additional edge.',
  aboutParagraphs: [
    'I am a final-year Computer Science & Engineering student focused on building fast, maintainable web applications and developer tooling. My core work spans React, Next.js, TypeScript and the MERN stack alongside cloud and AI service integrations.',
    'Beyond core engineering, I bring hands-on experience in UI/UX design systems and product thinking. This lets me own features end to end by translating ambiguous requirements into clean architecture and intuitive interfaces without friction between design and code.',
    'I am also GATE CSE qualified with strong fundamentals in algorithms, operating systems, database systems and computer architecture.'
  ],
  email: 'khushangsingh8508@gmail.com',
  githubUrl: 'https://github.com/KhushangSingh',
  githubHandle: '@KhushangSingh',
  linkedinUrl: 'https://www.linkedin.com/in/khushangsingh2004',
  leetcodeUrl: 'https://leetcode.com/u/KhushangSingh',
  resumeUrl: '/KhushangSingh_Resume01.pdf'
};

export const TECHNICAL_SKILLS = [
  {
    id: 'languages',
    label: 'Languages',
    span: 'lg:col-span-2',
    items: [
      { id: 'typescript', name: 'TypeScript' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'java', name: 'Java' },
      { id: 'python', name: 'Python' },
      { id: 'sql', name: 'SQL' }
    ]
  },
  {
    id: 'frontend',
    label: 'Frontend',
    span: 'lg:col-span-2',
    items: [
      { id: 'react', name: 'React' },
      { id: 'nextjs', name: 'Next.js' },
      { id: 'tailwind', name: 'Tailwind CSS' },
      { id: 'framer', name: 'Framer Motion' },
      { id: 'components', name: 'Component Libraries' }
    ]
  },
  {
    id: 'design',
    label: 'Product & Design',
    span: 'lg:col-span-2',
    items: [
      { id: 'figma', name: 'Figma' },
      { id: 'design-systems', name: 'Design Systems' },
      { id: 'prototyping', name: 'Prototyping' }
    ]
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    span: 'lg:col-span-3',
    items: [
      { id: 'nodejs', name: 'Node.js' },
      { id: 'express', name: 'Express' },
      { id: 'rest', name: 'REST APIs' },
      { id: 'socketio', name: 'Socket.io' },
      { id: 'mongodb', name: 'MongoDB' },
      { id: 'mysql', name: 'MySQL' },
      { id: 'dotnet', name: 'ASP.NET Core MVC' }
    ]
  },
  {
    id: 'cloud',
    label: 'Cloud & Tooling',
    span: 'lg:col-span-3',
    items: [
      { id: 'aws', name: 'AWS' },
      { id: 'git', name: 'Git' },
      { id: 'vercel', name: 'Vercel' },
      { id: 'render', name: 'Render' },
      { id: 'chrome', name: 'Chrome Extensions' },
      { id: 'vscode', name: 'VS Code Extensions' }
    ]
  }
];

export const PROJECTS = [
  {
    id: 'glasio-ui',
    title: 'Glasio UI',
    year: '2026',
    description:
      'Open-source React/Next.js glassmorphic component library published on npm, paired with companion VS Code scaffolding extensions and zero-bloat TypeScript primitives.',
    stackLine: 'React · Next.js · TypeScript · Tailwind CSS · npm · VS Code API',
    github: 'https://github.com/KhushangSingh/Glasio-UI',
    live: null,
    role: 'Creator & Core Maintainer',
    highlights: [
      'Engineered and published modular, accessible React/Next.js UI primitives on npm inside a structured monorepo.',
      'Built companion VS Code and IDE extensions plus CLI tooling to automate component scaffolding.',
      'Optimized bundle tree-shaking and strict TypeScript ergonomics with zero runtime dependencies bloat.'
    ],
    gallery: [
      '/images/projects/glasio/Glasio-Hero.png',
      '/images/projects/glasio/Glasio-ComponentPreview.png',
      '/images/projects/glasio/Glasio-CodeUsage.png',
      '/images/projects/glasio/Glasio-DocsIntro.png',
      '/images/projects/glasio/Glasio-ShowcaseFooter.png'
    ]
  },
  {
    id: 'otakucircle',
    title: 'OtakuCircle',
    year: '2025',
    description:
      'Hybrid microservice social discovery platform uniting a MERN REST core with a Python ML engine for low-latency recommendations, semantic search plus shared watch histories.',
    stackLine: 'MongoDB · Express · React · Node.js · Python ML · Render',
    github: 'https://github.com/KhushangSingh/OtakuCircle',
    live: 'https://otakucircle.vercel.app',
    role: 'Sole Full-Stack Engineer',
    highlights: [
      'Architected a hybrid Node.js + Python Flask microservice pipeline computing vector similarity recommendations and semantic search.',
      'Reduced cross-service latency through structured API caching and clean data normalization between Express and ML endpoints.',
      'Built friend activity feeds, collaborative watchlists plus multi-tab analytics views.'
    ],
    gallery: [
      '/images/projects/otakucircle/OC-LandingPage.png',
      '/images/projects/otakucircle/OC-TrendingNow.png',
      '/images/projects/otakucircle/OC-SmartSearch.png',
      '/images/projects/otakucircle/OC-ForYou.png',
      '/images/projects/otakucircle/OC-FriendsPage.png',
      '/images/projects/otakucircle/OC-AnimeDetails.png',
      '/images/projects/otakucircle/OC-UserProfile.png'
    ]
  },
  {
    id: 'clanforge',
    title: 'ClanForge',
    year: '2025',
    description:
      'Real-time hackathon and student team-matching platform featuring skill-verified discovery and a Socket.io-driven Request & Approval onboarding pipeline.',
    stackLine: 'React · Node.js · Express · MongoDB · Socket.io',
    github: 'https://github.com/KhushangSingh/ClanForge',
    live: null,
    role: 'Sole Full-Stack Engineer',
    highlights: [
      'Designed skill-indexed MongoDB schemas to match engineering teammates by verified technical competencies.',
      'Implemented a real-time Request & Approval workflow over Socket.io so team leads inspect applicant skills live before onboarding.',
      'Enforced server-side role guards and deterministic squad slot accounting across REST routes.'
    ],
    gallery: [
      '/images/projects/clanforge/SS-CoverPage.png',
      '/images/projects/clanforge/SS-FindSquadsPage1.png',
      '/images/projects/clanforge/SS-JoinedSquadsPage.png',
      '/images/projects/clanforge/SS-SquadCreate.png',
      '/images/projects/clanforge/SS-UserProfile.png'
    ]
  },
  {
    id: 'ledgerly',
    title: 'Ledgerly',
    year: '2026',
    description:
      'Full-stack developer resource hub with custom domain tagging and private notes, paired with a Google Chrome Extension for one-click cloud tab capture.',
    stackLine: 'MERN Stack · Chrome Extensions API · Vercel · Render',
    github: 'https://github.com/KhushangSingh/Ledgerly',
    live: null,
    role: 'Sole Full-Stack & Extension Engineer',
    highlights: [
      'Developed a companion Manifest V3 Google Chrome Extension capturing active browser tabs directly into cloud-synced stacks.',
      'Built categorized bookmark indexing, private contextual annotations, OAuth sessions plus global search filtering.',
      'Deployed decoupled client/server infrastructure across Vercel and Render.'
    ],
    gallery: [
      '/images/projects/ledgerly/Ledgerly-LandingPage.png',
      '/images/projects/ledgerly/Ledgerly-LinkHub-GridView.png',
      '/images/projects/ledgerly/Ledgerly-Categories-GirdView.png',
      '/images/projects/ledgerly/Ledgerly-Collections.png',
      '/images/projects/ledgerly/Ledgerly-Community.png',
      '/images/projects/ledgerly/Ledgerly-Tools.png',
      '/images/projects/ledgerly/Ledgerly-Vault.png'
    ]
  }
];

export const EXPERIENCE = [
  {
    role: 'Software Engineering & AI/ML Intern',
    org: 'MPOnline Limited',
    period: 'May 2026 – Aug 2026',
    bullets: [
      'Developed an ASP.NET Core MVC Library Management System with structured relational data workflows.',
      'Contributed to applied AI/ML engineering workflows and backend service integration.'
    ]
  },
  {
    role: 'Frontend Developer Intern',
    org: 'Pegorion Software Solutions Pvt.',
    period: 'Sept 2025',
    bullets: [
      'Built and refined production React frontend components focusing on responsive multi-device layouts.',
      'Maintained UI state consistency and clean modular component architecture.'
    ]
  },
  {
    role: 'Vice-President',
    org: 'GeeksforGeeks Student Chapter, VIT Bhopal',
    period: 'June 2025 – July 2026',
    bullets: [
      'Led campus-wide technical initiatives, hackathons plus coding workshops across engineering cohorts.',
      'Coordinated core engineering teams and aligned execution alongside faculty coordinators.'
    ]
  }
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science & Engineering (Core)',
  institution: 'VIT Bhopal University',
  period: '2023 – 2027',
  cgpa: '8.79 / 10'
};

export const CREDENTIALS = [
  {
    id: 'aws-ai-practitioner',
    title: 'AWS Certified AI Practitioner',
    detail: 'Amazon Web Services · AIF-C01',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Issued Oct 26, 2026 · Expires Oct 26, 2029',
    validationNumber: '307fc783314545edb5e03302382baa41',
    image: '/images/certs/aws-certified-ai-practitioner-certificate.png',
    certificateUrl: '/images/certs/aws-certified-ai-practitioner-certificate.pdf',
    summary:
      'Certification validating practical knowledge of artificial intelligence, machine learning, generative AI workflows plus governance across managed AWS services.',
    highlights: [
      'Generative AI and foundation model integration patterns using Amazon Bedrock and SageMaker.',
      'Responsible AI principles, model evaluation, prompt design alongside cost/security controls.',
      'Mapping product requirements to managed ML pipelines and retrieval-augmented architectures.'
    ],
    verificationUrl: 'https://aws.amazon.com/verification',
    verificationLabel: 'Verify on AWS'
  },
  {
    id: 'aws-cloud-support-associate',
    title: 'AWS Cloud Support Associate',
    detail: 'AWS / Coursera · 7-Course Certificate',
    issuer: 'Amazon Web Services · Coursera',
    date: 'Issued Dec 30, 2025',
    image: '/images/certs/aws-cloud-support-associate.png',
    summary:
      'Seven-course professional certificate covering cloud support workflows, infrastructure troubleshooting, networking, security fundamentals plus Python automation on AWS.',
    highlights: [
      'AWS cloud essentials, IAM troubleshooting, networking diagnostics plus infrastructure support.',
      'Python scripting for serverless workflows and operational automation on AWS.',
      'Cloud workload migration guidance and production issue triage.'
    ],
    verificationUrl: 'https://coursera.org/verify/professional-cert/UHMXCTX9ODYC',
    verificationLabel: 'Verify on Coursera'
  },
  {
    id: 'fullstack-web-development',
    title: 'Full-Stack Web Development Bootcamp',
    detail: 'Udemy · MERN & Web Engineering · 61.5 hrs',
    issuer: 'Udemy · Dr. Angela Yu',
    date: 'Issued Sept 5, 2025',
    validationNumber: 'UC-1dfb01bc-0c97-4def-9861-ad939a306fb3',
    image: '/images/certs/fullstack-web-development.jpg',
    summary:
      'Comprehensive full-stack web engineering curriculum spanning modern frontend interfaces, RESTful Node.js/Express backends, authentication plus SQL/NoSQL data modeling.',
    highlights: [
      'Responsive UI development with modern JavaScript, React components alongside styling systems.',
      'Backend API design, middleware architecture plus authentication using Node.js and Express.',
      'Database design, querying alongside end-to-end deployment workflows.'
    ],
    verificationUrl: 'https://ude.my/UC-1dfb01bc-0c97-4def-9861-ad939a306fb3',
    verificationLabel: 'Verify on Udemy'
  },
  {
    id: 'google-ux-design',
    title: 'Google UX Design',
    detail: 'Google / Coursera · 7-Course Certificate',
    issuer: 'Google · Coursera',
    date: 'Issued Jun 22, 2024',
    image: '/images/certs/google-ux-design.png',
    summary:
      'Seven-course Google career certificate focused on user-centered product design, wireframing, interactive Figma prototyping, usability research plus design systems.',
    highlights: [
      'User research, problem definition, information architecture alongside usability testing.',
      'High-fidelity design systems and interactive responsive prototypes in Figma.',
      'Translating accessibility standards and design craft into production frontend UI.'
    ],
    verificationUrl: 'https://coursera.org/verify/professional-cert/CZ3FPEDRYFT2',
    verificationLabel: 'Verify on Coursera'
  }
];
