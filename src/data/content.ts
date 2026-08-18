import type {
  AiTool,
  Course,
  KnowledgeResource,
  ProcessStep,
  Service,
  Testimonial,
  Workshop,
} from '../types'

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Courses', path: '/courses' },
  { label: 'Workshops', path: '/workshops' },
  { label: 'Tools', path: '/tools' },
  { label: 'KnowledgePedia', path: '/knowledgepedia' },
  { label: 'Contact', path: '/contact' },
] as const

export const heroStats = [
  { label: 'Learners Upskilled', value: 2400, suffix: '+' },
  { label: 'Agency Projects', value: 180, suffix: '+' },
  { label: 'Workshop Seats', value: 5200, suffix: '+' },
  { label: 'AI Tool Runs', value: 98000, suffix: '+' },
] as const

export const services: Service[] = [
  {
    id: 'web-dev',
    title: 'Web & Full-Stack Development',
    description:
      'Production-grade React, Node, and cloud-native applications engineered for scale.',
    icon: 'Code2',
    deliverables: ['MVP to enterprise apps', 'API design', 'DevOps pipelines'],
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description:
      'Research-led interfaces with conversion-focused flows and design systems.',
    icon: 'Palette',
    deliverables: ['Wireframes & prototypes', 'Design systems', 'Usability audits'],
  },
  {
    id: 'performance-marketing',
    title: 'Performance Marketing',
    description:
      'ROI-driven campaigns across Meta, Google, and LinkedIn with live analytics.',
    icon: 'TrendingUp',
    deliverables: ['Funnel strategy', 'Ad creatives', 'Attribution dashboards'],
  },
  {
    id: 'video-motion',
    title: 'Video Editing & Motion Graphics',
    description:
      'Scroll-stopping reels, explainers, and brand films with motion design.',
    icon: 'Clapperboard',
    deliverables: ['Short-form content', 'Motion graphics', 'Brand films'],
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity Setup',
    description:
      'Complete visual identity kits for startups, creators, and EdTech brands.',
    icon: 'Sparkles',
    deliverables: ['Logo suites', 'Brand guidelines', 'Social templates'],
  },
]

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Discover',
    description: 'Audit goals, audience, and competitive landscape.',
  },
  {
    step: 2,
    title: 'Design',
    description: 'Craft strategy, wireframes, and campaign architecture.',
  },
  {
    step: 3,
    title: 'Develop',
    description: 'Build, automate, and integrate across your stack.',
  },
  {
    step: 4,
    title: 'Deploy',
    description: 'Launch with QA, analytics, and performance monitoring.',
  },
  {
    step: 5,
    title: 'Scale',
    description: 'Optimize, iterate, and expand with data-backed insights.',
  },
]

export const courses: Course[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Engineering',
    category: 'Technical',
    level: 'Intermediate',
    duration: '12 weeks',
    price: '₹14,999',
    featured: true,
    syllabus: [
      'HTML, CSS, JavaScript foundations',
      'React + TypeScript architecture',
      'Node.js APIs & databases',
      'Deployment & CI/CD',
    ],
  },
  {
    id: 'python-ai',
    title: 'Python for AI & Automation',
    category: 'Technical',
    level: 'Beginner',
    duration: '10 weeks',
    price: '₹12,499',
    featured: true,
    syllabus: ['Python essentials', 'Data wrangling', 'ML basics', 'AI workflows'],
  },
  {
    id: 'aptitude',
    title: 'Aptitude & Reasoning Mastery',
    category: 'Aptitude & Reasoning',
    level: 'Beginner',
    duration: '8 weeks',
    price: '₹4,999',
    syllabus: ['Quantitative aptitude', 'Logical reasoning', 'Mock assessments'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Pro Track',
    category: 'Digital Marketing',
    level: 'Intermediate',
    duration: '9 weeks',
    price: '₹9,999',
    featured: true,
    syllabus: ['SEO & content', 'Paid ads', 'Analytics', 'Growth experiments'],
  },
  {
    id: 'video-editing',
    title: 'Creative Video Editing Lab',
    category: 'Creative Arts',
    level: 'Beginner',
    duration: '6 weeks',
    price: '₹7,499',
    syllabus: ['Premiere Pro', 'Motion basics', 'Short-form storytelling'],
  },
  {
    id: 'communication',
    title: 'Professional Communication',
    category: 'Non-Technical',
    level: 'Beginner',
    duration: '5 weeks',
    price: '₹3,999',
    syllabus: ['Business writing', 'Presentation skills', 'Interview prep'],
  },
]

export const courseCategories = [
  'All',
  'Technical',
  'Non-Technical',
  'Aptitude & Reasoning',
  'Digital Marketing',
  'Creative Arts',
] as const

export const workshops: Workshop[] = [
  {
    id: 'ai-bootcamp',
    title: 'AI Product Builder Bootcamp',
    track: 'Technical',
    date: '2026-09-15T09:00:00+05:30',
    seatsTotal: 60,
    seatsTaken: 47,
    mode: 'Live',
    description:
      'Ship an AI-powered micro-SaaS in 3 days with mentors from Diksuchika.',
  },
  {
    id: 'performance-sprint',
    title: 'Performance Marketing Sprint',
    track: 'Digital Marketing',
    date: '2026-09-22T10:00:00+05:30',
    seatsTotal: 40,
    seatsTaken: 31,
    mode: 'Hybrid',
    description:
      'Build and launch a high-converting ad funnel with live campaign reviews.',
  },
  {
    id: 'design-system',
    title: 'Design System Intensive',
    track: 'Creative Arts',
    date: '2026-10-05T11:00:00+05:30',
    seatsTotal: 35,
    seatsTaken: 18,
    mode: 'Live',
    description:
      'Craft a scalable design system and component library for modern products.',
  },
]

export const aiTools: AiTool[] = [
  {
    id: 'caption-gen',
    name: 'CaptionCraft AI',
    category: 'Marketing',
    description: 'Generate platform-native social captions with tone controls.',
    previewGradient: 'from-sky-500/30 to-blue-600/20',
  },
  {
    id: 'resume-parser',
    name: 'ResumeLens',
    category: 'Career',
    description: 'Parse resumes and map skills to job descriptions instantly.',
    previewGradient: 'from-cyan-400/30 to-indigo-600/20',
  },
  {
    id: 'ad-copy',
    name: 'AdPulse Writer',
    category: 'Marketing',
    description: 'Create ad variants optimized for CTR and conversion goals.',
    previewGradient: 'from-sky-400/25 to-violet-600/20',
  },
  {
    id: 'code-review',
    name: 'CodeGuard Reviewer',
    category: 'Development',
    description: 'AI-assisted PR reviews with security and performance hints.',
    previewGradient: 'from-emerald-400/20 to-sky-600/25',
  },
  {
    id: 'study-planner',
    name: 'StudyOrbit Planner',
    category: 'EdTech',
    description: 'Personalized study roadmaps based on goals and deadlines.',
    previewGradient: 'from-amber-400/20 to-sky-500/25',
  },
  {
    id: 'brand-kit',
    name: 'BrandForge Kit',
    category: 'Design',
    description: 'Generate brand palettes, typography, and mood boards.',
    previewGradient: 'from-pink-400/20 to-sky-500/25',
  },
]

export const toolCategories = ['All', 'Marketing', 'Career', 'Development', 'EdTech', 'Design'] as const

export const knowledgeResources: KnowledgeResource[] = [
  {
    id: 'notion-prompt-pack',
    title: 'Notion AI Prompt Pack',
    type: 'Notion Prompt',
    tier: 'regular',
    priceInr: 1,
    description: '50+ ready-to-use Notion prompts for productivity workflows.',
    tags: ['Notion', 'Productivity'],
  },
  {
    id: 'fullstack-roadmap',
    title: 'Full-Stack Developer Roadmap 2026',
    type: 'Roadmap',
    tier: 'crucial',
    priceInr: 10,
    description: 'Curated learning path from HTML to cloud deployment.',
    tags: ['Roadmap', 'Development'],
  },
  {
    id: 'marketing-cheatsheet',
    title: 'Performance Marketing Cheat Sheet',
    type: 'Cheat Sheet',
    tier: 'regular',
    priceInr: 1,
    description: 'Quick-reference metrics, formulas, and campaign checklists.',
    tags: ['Marketing', 'Ads'],
  },
  {
    id: 'interview-guide',
    title: 'Tech Interview Survival Guide',
    type: 'Guide',
    tier: 'crucial',
    priceInr: 10,
    description: 'DSA patterns, system design frameworks, and behavioral prep.',
    tags: ['Career', 'Interviews'],
  },
  {
    id: 'ai-study-roadmap',
    title: 'AI/ML Study Roadmap',
    type: 'Roadmap',
    tier: 'crucial',
    priceInr: 10,
    description: 'Structured path from Python basics to deployed ML models.',
    tags: ['AI', 'Roadmap'],
  },
  {
    id: 'content-calendar',
    title: 'Social Content Calendar Template',
    type: 'Notion Prompt',
    tier: 'regular',
    priceInr: 1,
    description: '30-day content planning template with hook formulas.',
    tags: ['Social', 'Content'],
  },
]

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    role: 'Startup Founder',
    quote:
      'Diksuchika rebuilt our brand site and doubled inbound leads within 6 weeks.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Arjun Reddy',
    role: 'CS Student',
    quote:
      'The full-stack course gave me portfolio projects that landed my first internship.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Meera Patel',
    role: 'Marketing Manager',
    quote:
      'Their performance marketing sprint transformed how our team runs campaigns.',
    rating: 5,
  },
]

export const passPricing = {
  regular: { label: '1-Day Pass', price: 1, duration: '1 day' },
  crucial: { label: 'Instant Unlock', price: 10, duration: 'Permanent' },
  monthly: { label: 'All-Access Monthly', price: 30, duration: '30 days' },
} as const

export const contactServices = [
  'Agency Project',
  'Course Enrollment',
  'Workshop Registration',
  'Freelance Collaboration',
  'General Inquiry',
] as const
