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
      { id: 'java', name: 'Java' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'typescript', name: 'TypeScript' },
      { id: 'python', name: 'Python' }
    ]
  },
  {
    id: 'frontend',
    label: 'Frontend',
    span: 'lg:col-span-2',
    items: [
      { id: 'react', name: 'React' },
      { id: 'tailwind', name: 'Tailwind CSS' },
      { id: 'nextjs', name: 'Next.js' },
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
      { id: 'prototyping', name: 'Prototyping' },
      { id: 'design-systems', name: 'Design Systems' }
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
      { id: 'mongodb', name: 'MongoDB' },
      { id: 'mysql', name: 'MySQL' },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'socketio', name: 'Socket.io' },
      { id: 'dotnet', name: 'ASP.NET Core MVC' }
    ]
  },
  {
    id: 'cloud',
    label: 'Cloud & Tooling',
    span: 'lg:col-span-3',
    items: [
      { id: 'aws', name: 'AWS' },
      { id: 'gcloud', name: 'Google Cloud Console' },
      { id: 'supabase', name: 'Supabase' },
      { id: 'cloudflare', name: 'Cloudflare' },
      { id: 'vercel', name: 'Vercel' },
      { id: 'render', name: 'Render' },
      { id: 'git', name: 'Git' },
      { id: 'postman', name: 'Postman' },
      { id: 'playwright', name: 'Playwright' },
      { id: 'vscode', name: 'VS Code' },
      { id: 'antigravity', name: 'Antigravity' },
      { id: 'codex', name: 'Codex' },
      { id: 'claude', name: 'Claude' }
    ]
  }
];

export const PROJECTS = [
  {
    id: 'otakucircle',
    title: 'OtakuCircle',
    year: '2025',
    description:
      'Hybrid microservice social discovery platform uniting a MERN REST core with a Python ML engine for low-latency recommendations, semantic search plus shared watch histories.',
    summaryRuns: [
      { text: 'Hybrid ' },
      { text: 'microservice social discovery platform', emphasis: 'bold' },
      { text: ' uniting a ' },
      { text: 'MERN REST core', emphasis: 'bold' },
      { text: ' with a ' },
      { text: 'Python ML engine', emphasis: 'bold' },
      { text: ' for low-latency recommendations, ' },
      { text: 'semantic search', emphasis: 'bold' },
      { text: ' plus shared watch histories.' }
    ],
    stackLine: 'MongoDB · Express · React · Node.js · Python Flask · Render',
    github: 'https://github.com/KhushangSingh/OtakuCircle',
    live: 'https://otakucircle.vercel.app',
    role: 'Sole Full-Stack Engineer',
    specs: [
      { label: 'Architecture', value: 'MERN + Python Flask' },
      { label: 'Recommendation Engine', value: 'Vector Cosine Similarity' },
      { label: 'Core Experience', value: 'Semantic Search & Feeds' },
      { label: 'Deployment', value: 'Vercel + Render' }
    ],
    highlights: [
      {
        title: 'Hybrid ML Pipeline',
        detail: 'Paired an Express REST core with a Flask vector similarity service for personalized picks.'
      },
      {
        title: 'Semantic Discovery',
        detail: 'Built intent-aware title search plus trending carousels without heavy client waterfalls.'
      },
      {
        title: 'Cross-Service Caching',
        detail: 'Normalized payloads and cached repeated ML lookups to keep feed latency low.'
      },
      {
        title: 'Social Tracking',
        detail: 'Added friend activity streams, shared watchlists and multi-tab profile analytics.'
      }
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
    summaryRuns: [
      { text: 'Real-time ' },
      { text: 'hackathon & student team-matching platform', emphasis: 'bold' },
      { text: ' featuring ' },
      { text: 'skill-verified discovery', emphasis: 'bold' },
      { text: ' and a ' },
      { text: 'Socket.io-driven Request & Approval', emphasis: 'bold' },
      { text: ' onboarding pipeline.' }
    ],
    stackLine: 'React · Node.js · Express · MongoDB · Socket.io',
    github: 'https://github.com/KhushangSingh/ClanForge',
    live: 'https://clanforge.vercel.app/',
    role: 'Sole Full-Stack Engineer',
    specs: [
      { label: 'Architecture', value: 'MERN + Socket.io' },
      { label: 'Discovery Model', value: 'Skill-Indexed Schemas' },
      { label: 'Onboarding Flow', value: 'Live Request & Approval' },
      { label: 'Backend Safety', value: 'Role & Slot Guards' }
    ],
    highlights: [
      {
        title: 'Verified Skill Matching',
        detail: 'Indexed MongoDB team schemas to surface teammates by verified technical competencies.'
      },
      {
        title: 'Realtime Onboarding',
        detail: 'Streamed Socket.io applicant requests so leads review skills and approve live.'
      },
      {
        title: 'Deterministic Slots',
        detail: 'Enforced atomic squad capacity checks and route-level role permissions.'
      },
      {
        title: 'Squad Workspace',
        detail: 'Built create-squad flows, joined roster views and searchable open-team cards.'
      }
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
    id: 'glasio-ui',
    title: 'Glasio UI',
    year: '2026',
    description:
      'Open-source React/Next.js glassmorphic component library published on npm, paired with companion VS Code scaffolding extensions and zero-bloat TypeScript primitives.',
    summaryRuns: [
      { text: 'Open-source ' },
      { text: 'React/Next.js glassmorphic component library', emphasis: 'bold' },
      { text: ' published on ' },
      { text: 'npm', emphasis: 'bold' },
      { text: ', paired with ' },
      { text: 'companion VS Code scaffolding extensions', emphasis: 'bold' },
      { text: ' and ' },
      { text: 'zero-bloat TypeScript primitives', emphasis: 'bold' },
      { text: '.' }
    ],
    stackLine: 'React · Next.js · TypeScript · Tailwind CSS · npm · VS Code API',
    github: 'https://github.com/KhushangSingh/Glasio-UI',
    live: 'https://glasioui.vercel.app/',
    role: 'Creator & Core Maintainer',
    specs: [
      { label: 'Package Registry', value: 'Published on npm' },
      { label: 'IDE Extensions', value: 'VS Code & Antigravity' },
      { label: 'Primitives', value: 'React · Next.js · TS' },
      { label: 'Runtime Design', value: 'Tree-Shakeable CSS' }
    ],
    highlights: [
      {
        title: 'Zero-Bloat Primitives',
        detail: 'Built modular Tailwind + Framer Motion glass components with strict TypeScript types.'
      },
      {
        title: 'One-Click Docs Site',
        detail: 'Shipped interactive component previews with instant copy-paste code and background toggles.'
      },
      {
        title: 'Custom IDE Tooling',
        detail: 'Published VS Code and Google Antigravity snippet extensions to scaffold UI faster.'
      },
      {
        title: 'Monorepo Packaging',
        detail: 'Configured clean ESM exports and tree-shaking with zero heavy runtime overhead.'
      }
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
    id: 'ledgerly',
    title: 'Ledgerly',
    year: '2026',
    description:
      'Full-stack developer resource hub with custom domain tagging and private notes, paired with a Google Chrome Extension for one-click cloud tab capture.',
    summaryRuns: [
      { text: 'Full-stack ' },
      { text: 'developer resource hub', emphasis: 'bold' },
      { text: ' with custom ' },
      { text: 'domain tagging', emphasis: 'bold' },
      { text: ' and private notes, paired with a ' },
      { text: 'Google Chrome Extension', emphasis: 'bold' },
      { text: ' for one-click cloud tab capture.' }
    ],
    stackLine: 'MERN Stack · Chrome Extensions API · Vercel · Render',
    github: 'https://github.com/KhushangSingh/Ledgerly',
    live: 'https://ledgerly-ks.vercel.app/',
    role: 'Sole Full-Stack & Extension Engineer',
    specs: [
      { label: 'Browser Capture', value: 'Manifest V3 Extension' },
      { label: 'Web Platform', value: 'MERN + OAuth Sessions' },
      { label: 'Organization', value: 'Domain Tags & Vault' },
      { label: 'Deployment', value: 'Vercel + Render' }
    ],
    highlights: [
      {
        title: 'One-Click Tab Capture',
        detail: 'Engineered a Manifest V3 Chrome Extension syncing active browser tabs into cloud stacks.'
      },
      {
        title: 'Structured Link Hub',
        detail: 'Built category grid views, nested collections and instant keyword/domain search.'
      },
      {
        title: 'Private Note Vault',
        detail: 'Added contextual developer annotations alongside encrypted/private bookmark spaces.'
      },
      {
        title: 'Decoupled Hosting',
        detail: 'Connected Vite/React client on Vercel to Express/MongoDB services on Render.'
      }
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
    id: 'mponline',
    role: 'Software Engineering & AI/ML Intern',
    org: 'MPOnline Limited',
    logo: 'mponline',
    period: 'May 2026 – Jul 2026',
    bullets: [
      'Developed an ASP.NET Core MVC Library Management System with structured relational data workflows.',
      'Contributed to applied AI/ML engineering workflows and backend service integration.'
    ]
  },
  {
    id: 'gfg-vitb',
    role: 'Vice-President',
    org: 'GeeksforGeeks Student Chapter, VIT Bhopal',
    logo: 'geeksforgeeks',
    period: 'Oct 2024 – Jul 2026',
    bullets: [
      'Led campus-wide technical initiatives, hackathons plus coding workshops across engineering cohorts.',
      'Coordinated core engineering teams and aligned execution alongside faculty coordinators.'
    ]
  },
  {
    id: 'evclub-vitb',
    role: 'UI/UX & Design Lead',
    org: 'The Electric Vehicle Club, VIT Bhopal',
    logo: 'evclub',
    period: 'Oct 2024 – Mar 2025',
    bullets: [
      'Led end-to-end visual strategy alongside UI/UX design and frontend development for the official club website.',
      'Managed a collaborative design team while standardizing component workflows across digital releases.'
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
    provider: 'aws',
    title: 'AWS Certified AI Practitioner',
    detail: 'Amazon Web Services · AIF-C01',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Issued Oct 26, 2026 · Expires Oct 26, 2029',
    validationNumber: '307fc783314545edb5e03302382baa41',
    image: '/images/certs/aws-certified-ai-practitioner-certificate.png',
    summary:
      'Validated foundational fluency in AI, machine learning and generative AI workflows across managed AWS services.',
    highlights: [
      {
        title: 'AI & ML Core',
        detail: 'Supervised, unsupervised and reinforcement learning fundamentals'
      },
      {
        title: 'Generative AI',
        detail: 'Transformer concepts, diffusion models and multimodal generation'
      },
      {
        title: 'AWS AI Services',
        detail: 'Amazon Bedrock, SageMaker and Amazon Q service selection'
      },
      {
        title: 'Prompt Engineering',
        detail: 'Zero-shot, few-shot and retrieval-augmented generation (RAG)'
      },
      {
        title: 'Responsible AI',
        detail: 'Bias detection, guardrail policies, privacy and cost governance'
      }
    ],
    verificationUrl: 'https://aws.amazon.com/verification',
    verificationLabel: 'Verify on AWS'
  },
  {
    id: 'aws-cloud-support-associate',
    provider: 'aws',
    title: 'AWS Cloud Support Associate',
    detail: 'AWS / Coursera · 7-Course Certificate',
    issuer: 'Amazon Web Services · Coursera',
    date: 'Issued Dec 30, 2025',
    image: '/images/certs/aws-cloud-support-associate.png',
    summary:
      'Seven-course AWS specialization focused on core cloud infrastructure, operations troubleshooting and Python automation.',
    highlights: [
      {
        title: 'Cloud Infrastructure',
        detail: 'EC2 compute instances, S3 storage classes and AWS global architecture'
      },
      {
        title: 'Identity & Security',
        detail: 'IAM roles, least-privilege policies and KMS key management'
      },
      {
        title: 'Cloud Networking',
        detail: 'VPC subnets, security groups, Route 53 DNS and load balancing'
      },
      {
        title: 'Support & Diagnostics',
        detail: 'CloudWatch metrics, log analysis and production incident triage'
      },
      {
        title: 'Python Automation',
        detail: 'AWS Lambda scripting and boto3 operational workflows'
      }
    ],
    verificationUrl: 'https://coursera.org/verify/professional-cert/UHMXCTX9ODYC',
    verificationLabel: 'Verify on Coursera'
  },
  {
    id: 'fullstack-web-development',
    provider: 'udemy',
    title: 'Full-Stack Web Development Bootcamp',
    detail: 'Udemy · MERN & Web Engineering · 61.5 hrs',
    issuer: 'Udemy · Dr. Angela Yu',
    date: 'Issued Sept 5, 2025',
    validationNumber: 'UC-1dfb01bc-0c97-4def-9861-ad939a306fb3',
    image: '/images/certs/fullstack-web-development.jpg',
    summary:
      '61.5-hour web engineering curriculum covering responsive frontend UI, RESTful backend services and database modeling.',
    highlights: [
      {
        title: 'Frontend Markup & Styling',
        detail: 'Semantic HTML5, responsive CSS3, Flexbox, Grid and Bootstrap'
      },
      {
        title: 'JavaScript & React',
        detail: 'ES6+ DOM engineering, React hooks and reusable component state'
      },
      {
        title: 'Backend Runtimes',
        detail: 'Node.js runtime patterns and Express.js REST API routing'
      },
      {
        title: 'Databases & Modeling',
        detail: 'PostgreSQL relational schemas, SQL queries and EJS templating'
      },
      {
        title: 'Auth & Security',
        detail: 'Session cookies, OAuth 2.0 flows and credential hashing'
      },
      {
        title: 'Version Control & APIs',
        detail: 'Git CLI workflows, REST API integration and production deployment'
      }
    ],
    verificationUrl: 'https://ude.my/UC-1dfb01bc-0c97-4def-9861-ad939a306fb3',
    verificationLabel: 'Verify on Udemy'
  },
  {
    id: 'google-cloud-llm',
    provider: 'google',
    title: 'Introduction to Large Language Models',
    detail: 'Google Cloud (Coursera) · Generative AI',
    issuer: 'Google Cloud · Coursera',
    date: 'Issued Nov 12, 2025',
    image: '/images/certs/google-cloud-llm.png',
    summary:
      'Google Cloud credential covering large language model behavior, prompt design strategies and enterprise AI adoption.',
    highlights: [
      {
        title: 'LLM Architecture',
        detail: 'Pre-training, fine-tuning objectives and context-window trade-offs'
      },
      {
        title: 'Prompt Engineering',
        detail: 'Structured prompting for summarization, extraction and code tasks'
      },
      {
        title: 'Model Adaptation',
        detail: 'Instruction tuning methods and domain-specific model selection'
      },
      {
        title: 'Cloud AI Tooling',
        detail: 'Vertex AI Studio workflows for rapid generative AI prototyping'
      }
    ],
    verificationUrl: 'https://coursera.org/verify/L1G6R2XQS6ZJ',
    verificationLabel: 'Verify on Coursera'
  },
  {
    id: 'google-ux-design',
    provider: 'google',
    title: 'Google UX Design',
    detail: 'Google / Coursera · 7-Course Certificate',
    issuer: 'Google · Coursera',
    date: 'Issued Jun 22, 2024',
    image: '/images/certs/google-ux-design.png',
    summary:
      'Seven-course product design specialization focused on end-to-end UX research, wireframing and Figma design systems.',
    highlights: [
      {
        title: 'UX Research',
        detail: 'User interviews, empathy maps, personas and problem framing'
      },
      {
        title: 'Information Architecture',
        detail: 'Task flows, sitemaps and structured multi-screen navigation'
      },
      {
        title: 'Wireframing & Prototyping',
        detail: 'Low-to-high fidelity interactive responsive prototypes in Figma'
      },
      {
        title: 'Visual Design Systems',
        detail: 'Typography hierarchy, grid spacing and reusable component tokens'
      },
      {
        title: 'Usability & Accessibility',
        detail: 'Moderated usability testing, WCAG contrast and assistive audits'
      }
    ],
    verificationUrl: 'https://coursera.org/verify/professional-cert/CZ3FPEDRYFT2',
    verificationLabel: 'Verify on Coursera'
  },
  {
    id: 'google-project-management',
    provider: 'google',
    title: 'Google Project Management',
    detail: 'Google / Coursera · 7-Course Certificate',
    issuer: 'Google · Coursera',
    date: 'Issued Dec 31, 2025',
    image: '/images/certs/google-project-management.png',
    summary:
      'Seven-course execution credential focused on Agile Scrum delivery, project scoping and structured risk tracking.',
    highlights: [
      {
        title: 'Agile & Scrum',
        detail: 'Sprint planning, backlog prioritization and iterative retrospectives'
      },
      {
        title: 'Project Initiation',
        detail: 'Scope definition, project charters and milestone roadmaps'
      },
      {
        title: 'Risk Management',
        detail: 'Dependency mapping, blocker mitigation and contingency plans'
      },
      {
        title: 'Stakeholder Alignment',
        detail: 'Status reporting, clear documentation and cross-team handoffs'
      },
      {
        title: 'Quality & Delivery',
        detail: 'Acceptance criteria verification and launch readiness checklists'
      }
    ],
    verificationUrl: 'https://coursera.org/verify/professional-cert/ACRROX4GT3O0',
    verificationLabel: 'Verify on Coursera'
  }
];
