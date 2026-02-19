export type PositionType = 'role' | 'task';
export type Compensation = 'paid' | 'volunteer';
export type LocationType = 'remote' | 'onsite' | 'hybrid';

export interface Position {
  id: string;
  title: string;
  type: PositionType;
  compensation: Compensation;
  location: LocationType;
  department: string;
  summary: string;
  tags: string[];
  postedDate: string;
  status: 'open' | 'filled';
  // Role-specific
  responsibilities?: string[];
  qualifications?: string[];
  niceToHave?: string[];
  commitment?: string;
  duration?: string;
  // Task-specific
  deliverables?: { title: string; description: string }[];
  checklist?: { item: string; completed: boolean }[];
  deadline?: string;
  estimatedHours?: string;
  taskContext?: string;
}

export const positions: Position[] = [
  // --- ROLES ---
  {
    id: 'frontend-engineer',
    title: 'Frontend Engineer',
    type: 'role',
    compensation: 'paid',
    location: 'remote',
    department: 'Engineering',
    summary:
      'Join the core engineering team to build and maintain performant, accessible interfaces for our developer tools and internal platforms. You will work across the design system, component library, and production web applications — shipping features that shape how thousands of engineers interact with infrastructure daily.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Design Systems'],
    postedDate: '2026-02-10',
    status: 'open',
    responsibilities: [
      'Build and maintain React-based UI components for internal developer platforms',
      'Collaborate with design to translate Figma specs into pixel-perfect, accessible interfaces',
      'Optimize web performance — bundle sizes, render cycles, and perceived speed',
      'Write unit and integration tests for critical user flows',
      'Contribute to the shared design system and component documentation',
      'Participate in code reviews and architectural discussions',
    ],
    qualifications: [
      '3+ years of experience building production React applications',
      'Strong proficiency in TypeScript and modern CSS (Tailwind, CSS-in-JS)',
      'Experience with design systems and component-driven development',
      'Understanding of web accessibility standards (WCAG 2.1)',
      'Comfortable working async in a distributed team',
    ],
    niceToHave: [
      'Experience with Next.js or Remix',
      'Familiarity with Storybook and visual regression testing',
      'Contributions to open-source projects',
      'Background in developer tooling or infrastructure products',
    ],
    commitment: 'Full-time (40 hrs/week)',
    duration: 'Ongoing',
  },
  {
    id: 'community-manager',
    title: 'Community Manager',
    type: 'role',
    compensation: 'volunteer',
    location: 'remote',
    department: 'Community',
    summary:
      'Help grow and nurture our developer community across Discord, Twitter, and in-person meetups. You will be the voice and heartbeat of the community — curating conversations, organizing events, spotlighting member projects, and ensuring every new member feels welcome and empowered to contribute.',
    tags: ['Community', 'Social Media', 'Events', 'Developer Relations'],
    postedDate: '2026-02-05',
    status: 'open',
    responsibilities: [
      'Moderate and engage with members across Discord, Twitter/X, and community forums',
      'Plan and host monthly community calls, AMAs, and virtual meetups',
      'Curate and share community highlights, project showcases, and member spotlights',
      'Onboard new members and create welcoming documentation and guides',
      'Collect community feedback and relay insights to the core team',
      'Collaborate with content creators to amplify community voices',
    ],
    qualifications: [
      'Experience managing or moderating online communities (Discord, Slack, or similar)',
      'Excellent written communication and a warm, inclusive tone',
      'Self-motivated and comfortable working independently',
      'Genuine interest in developer culture, open source, or the African tech ecosystem',
    ],
    niceToHave: [
      'Experience with community analytics tools',
      'Background in technical writing or content creation',
      'Connections within African tech communities',
    ],
    commitment: '10–15 hrs/week',
    duration: '6 months (renewable)',
  },
  {
    id: 'devops-engineer',
    title: 'DevOps / Platform Engineer',
    type: 'role',
    compensation: 'paid',
    location: 'hybrid',
    department: 'Infrastructure',
    summary:
      'Own and evolve the CI/CD pipelines, cloud infrastructure, and observability stack that powers our services. You will design scalable deployment strategies, implement infrastructure-as-code, and ensure our systems are reliable, secure, and cost-efficient at scale.',
    tags: ['AWS', 'Terraform', 'Kubernetes', 'CI/CD', 'Observability'],
    postedDate: '2026-01-28',
    status: 'open',
    responsibilities: [
      'Design, build, and maintain CI/CD pipelines using GitHub Actions and ArgoCD',
      'Manage cloud infrastructure on AWS using Terraform and CloudFormation',
      'Operate and scale Kubernetes clusters for production workloads',
      'Implement monitoring, alerting, and observability with Datadog and Grafana',
      'Conduct incident response and lead post-mortems for production issues',
      'Automate toil and improve developer experience for the engineering team',
    ],
    qualifications: [
      '4+ years in DevOps, SRE, or platform engineering roles',
      'Deep experience with AWS services (ECS, EKS, RDS, S3, IAM)',
      'Proficiency in Infrastructure-as-Code (Terraform preferred)',
      'Strong Linux systems administration skills',
      'Experience with container orchestration (Kubernetes or ECS)',
    ],
    niceToHave: [
      'Experience with multi-region or multi-cloud architectures',
      'Familiarity with FinOps and cloud cost optimization',
      'Security engineering background or certifications',
    ],
    commitment: 'Full-time (40 hrs/week)',
    duration: 'Ongoing',
  },
  {
    id: 'content-writer',
    title: 'Technical Content Writer',
    type: 'role',
    compensation: 'volunteer',
    location: 'remote',
    department: 'Content',
    summary:
      'Craft clear, engaging technical content — from deep-dive tutorials and architecture breakdowns to thought leadership essays. You will help translate complex engineering concepts into approachable writing that serves both junior developers learning the craft and senior engineers seeking nuanced perspectives.',
    tags: ['Technical Writing', 'Documentation', 'Tutorials', 'Blog'],
    postedDate: '2026-02-12',
    status: 'open',
    responsibilities: [
      'Write 2–3 long-form technical articles per month (tutorials, essays, or guides)',
      'Research and fact-check technical concepts before publication',
      'Collaborate with engineers to document internal tools and architectural decisions',
      'Edit and proofread community-contributed content',
      'Maintain a consistent voice and style aligned with the blog\'s editorial guidelines',
    ],
    qualifications: [
      'Strong technical writing portfolio (blog posts, docs, or published articles)',
      'Ability to explain complex topics clearly without oversimplifying',
      'Familiarity with software engineering concepts (cloud, APIs, distributed systems)',
      'Comfortable using Markdown and Git-based workflows',
    ],
    niceToHave: [
      'Experience writing for developer audiences at scale',
      'Background in software engineering or computer science',
      'Familiarity with SEO best practices for technical content',
    ],
    commitment: '8–12 hrs/week',
    duration: '3 months (renewable)',
  },
  {
    id: 'product-designer',
    title: 'Product Designer',
    type: 'role',
    compensation: 'paid',
    location: 'remote',
    department: 'Design',
    summary:
      'Shape the user experience across our developer tools and web platforms. You will own the design process end-to-end — from user research and wireframing through high-fidelity prototypes and design system contributions — ensuring every interaction feels intentional, beautiful, and deeply functional.',
    tags: ['UI/UX', 'Figma', 'Design Systems', 'User Research'],
    postedDate: '2026-02-01',
    status: 'open',
    responsibilities: [
      'Lead end-to-end design for new features — from discovery through delivery',
      'Conduct user research, usability testing, and design critiques',
      'Create wireframes, prototypes, and high-fidelity mockups in Figma',
      'Contribute to and evolve the shared design system and component library',
      'Partner closely with engineering to ensure design intent is preserved in implementation',
      'Present design rationale and trade-offs to stakeholders',
    ],
    qualifications: [
      '3+ years of product design experience, ideally in developer tools or B2B SaaS',
      'Expert-level proficiency in Figma (auto-layout, components, variables)',
      'Strong portfolio demonstrating systems thinking and interaction design',
      'Experience collaborating directly with engineers in agile workflows',
    ],
    niceToHave: [
      'Familiarity with frontend code (HTML/CSS/React)',
      'Experience designing for accessibility and internationalization',
      'Background in information architecture or data visualization',
    ],
    commitment: 'Full-time (40 hrs/week)',
    duration: 'Ongoing',
  },

  // --- TASKS ---
  {
    id: 'logo-redesign',
    title: 'Emblem & Logo Redesign',
    type: 'task',
    compensation: 'paid',
    location: 'remote',
    department: 'Design',
    summary:
      'Redesign the personal brand emblem to align with the new neo-vintage aesthetic — deep midnight tones, teal accent, and warm parchment feel. The current emblem uses sky blue, navy, and gold which feel out of place against the refined dark palette. Deliver a cohesive SVG emblem that works at 32px and 300px.',
    tags: ['Branding', 'SVG', 'Visual Identity'],
    postedDate: '2026-02-15',
    status: 'open',
    taskContext:
      'The current emblem features a ship/compass motif rendered in sky blue (#8EC8E8), navy (#0F2247), and gold (#D4A843). The site has evolved to a neo-vintage dark-first palette with midnight blue-black (#0B0F19), warm parchment (#E2DDD5), and teal (#3DBAA2). The emblem needs to feel native to this new system while preserving the nautical/exploration metaphor.',
    deliverables: [
      {
        title: 'Primary Emblem SVG',
        description:
          'A scalable SVG emblem that works from 32px (favicon/nav) to 300px (hero/about). Must use the new palette (midnight, parchment, teal, gold accent). Preserve the ship/compass metaphor or propose a refined alternative.',
      },
      {
        title: 'Monochrome Variant',
        description:
          'A single-color version of the emblem for use on dark and light backgrounds. Should work in pure white (#E2DDD5) on dark and pure dark (#0B0F19) on light.',
      },
      {
        title: 'Favicon Package',
        description:
          'Optimized versions for favicon (16px, 32px, 180px apple-touch). SVG favicon preferred with PNG fallbacks.',
      },
      {
        title: 'Style Guide Page',
        description:
          'A single-page reference showing the emblem in context — on both dark and light backgrounds, at all sizes, with spacing and usage guidelines.',
      },
    ],
    checklist: [
      { item: 'Review current emblem and identify elements to preserve', completed: false },
      { item: 'Create 3 concept sketches using the new palette', completed: false },
      { item: 'Present concepts for feedback and select direction', completed: false },
      { item: 'Refine selected concept to final SVG', completed: false },
      { item: 'Create monochrome variant', completed: false },
      { item: 'Export favicon package (16px, 32px, 180px)', completed: false },
      { item: 'Build style guide page with usage examples', completed: false },
      { item: 'Test emblem rendering across browsers and sizes', completed: false },
      { item: 'Deliver final assets and source files', completed: false },
    ],
    deadline: '2026-03-15',
    estimatedHours: '20–30 hours',
  },
  {
    id: 'accessibility-audit',
    title: 'Accessibility Audit & Remediation',
    type: 'task',
    compensation: 'volunteer',
    location: 'remote',
    department: 'Engineering',
    summary:
      'Conduct a comprehensive WCAG 2.1 AA accessibility audit of the blog, identify violations, and implement fixes. The audit should cover keyboard navigation, screen reader compatibility, color contrast, focus management, and ARIA attribute correctness across all 6 section pages and 3 article detail pages.',
    tags: ['Accessibility', 'WCAG', 'a11y', 'Audit'],
    postedDate: '2026-02-08',
    status: 'open',
    taskContext:
      'The blog is built with React, React Router, and Tailwind CSS. It features a dark/light theme toggle, reading progress bar, definition popovers (click-triggered), and a highlight-to-share toolbar. These interactive features likely need attention for keyboard and screen reader accessibility.',
    deliverables: [
      {
        title: 'Audit Report',
        description:
          'A structured report documenting all WCAG 2.1 AA violations found, organized by severity (critical, major, minor). Include screenshots, affected components, and the specific WCAG criterion violated.',
      },
      {
        title: 'Remediation Pull Request',
        description:
          'A PR implementing fixes for all critical and major violations. Each commit should reference the specific issue from the audit report.',
      },
      {
        title: 'Testing Checklist',
        description:
          'A reusable checklist for ongoing accessibility testing that the team can run before each release. Cover keyboard nav, screen reader, color contrast, and motion preferences.',
      },
    ],
    checklist: [
      { item: 'Run automated scan with axe-core on all pages', completed: false },
      { item: 'Manual keyboard navigation test across all routes', completed: false },
      { item: 'Screen reader testing (VoiceOver + NVDA) on key flows', completed: false },
      { item: 'Color contrast verification for both themes', completed: false },
      { item: 'Test definition popover keyboard accessibility', completed: false },
      { item: 'Test share-selection toolbar with keyboard', completed: false },
      { item: 'Verify focus management on route transitions', completed: false },
      { item: 'Document all findings in audit report', completed: false },
      { item: 'Implement critical and major fixes', completed: false },
      { item: 'Create reusable testing checklist', completed: false },
    ],
    deadline: '2026-03-01',
    estimatedHours: '15–25 hours',
  },
  {
    id: 'newsletter-template',
    title: 'Newsletter Email Template',
    type: 'task',
    compensation: 'volunteer',
    location: 'remote',
    department: 'Content',
    summary:
      'Design and code a responsive HTML email template for the weekly newsletter. The template should reflect the blog\'s neo-vintage aesthetic, support dark mode email clients, and be compatible with major providers (Gmail, Outlook, Apple Mail). It will be used to share new essays, case studies, and community highlights.',
    tags: ['Email', 'HTML', 'Design', 'Newsletter'],
    postedDate: '2026-02-14',
    status: 'open',
    taskContext:
      'The newsletter will be sent weekly, featuring 1–2 new blog posts, a community highlight, and a personal note. The design should feel like a natural extension of the blog — using Playfair Display for headings (with fallback to Georgia), warm tones, and the teal accent. Must be MJML or table-based HTML for cross-client compatibility.',
    deliverables: [
      {
        title: 'Newsletter Template (HTML)',
        description:
          'A fully responsive HTML email template with sections for: header with emblem, featured article, secondary articles list, community highlight, personal note, and footer with social links.',
      },
      {
        title: 'Dark Mode Support',
        description:
          'The template must include @media (prefers-color-scheme: dark) styles that adapt gracefully in Apple Mail, Outlook, and Gmail. Test and document behavior across clients.',
      },
      {
        title: 'Content Guide',
        description:
          'A short guide explaining how to populate the template — which fields to edit, image size requirements, and character limits for each section.',
      },
    ],
    checklist: [
      { item: 'Design newsletter layout in Figma', completed: false },
      { item: 'Code HTML template with table-based layout', completed: false },
      { item: 'Add dark mode media query styles', completed: false },
      { item: 'Test in Gmail (web + mobile)', completed: false },
      { item: 'Test in Apple Mail (macOS + iOS)', completed: false },
      { item: 'Test in Outlook (desktop + web)', completed: false },
      { item: 'Write content population guide', completed: false },
      { item: 'Deliver final HTML + assets', completed: false },
    ],
    deadline: '2026-03-10',
    estimatedHours: '12–18 hours',
  },
  {
    id: 'performance-optimization',
    title: 'Performance Audit & Optimization',
    type: 'task',
    compensation: 'paid',
    location: 'remote',
    department: 'Engineering',
    summary:
      'Profile the blog\'s runtime and loading performance, identify bottlenecks, and implement optimizations to achieve a Lighthouse performance score of 95+ across all pages. Focus areas include bundle splitting, image optimization, font loading strategy, and reducing layout shifts.',
    tags: ['Performance', 'Lighthouse', 'Core Web Vitals', 'Optimization'],
    postedDate: '2026-02-11',
    status: 'open',
    taskContext:
      'The blog loads three custom fonts (Playfair Display, Jost, Geist Mono), uses react-markdown for content rendering, and has interactive features (popovers, progress bar, speech synthesis). The current Lighthouse score is estimated around 75–85. Target is 95+ on mobile and desktop.',
    deliverables: [
      {
        title: 'Performance Audit Report',
        description:
          'Detailed Lighthouse and Web Vitals report for all page types (home, section listing, article detail). Include LCP, FID, CLS, and TTFB metrics with specific bottleneck analysis.',
      },
      {
        title: 'Optimization Implementation',
        description:
          'A PR implementing performance improvements: code splitting, lazy loading, font display optimization, image format conversion, and any necessary architectural changes.',
      },
      {
        title: 'Before/After Comparison',
        description:
          'A document comparing Lighthouse scores and Core Web Vitals before and after optimization, with explanations of what each change improved.',
      },
    ],
    checklist: [
      { item: 'Run baseline Lighthouse audit on all page types', completed: false },
      { item: 'Analyze bundle size and identify splitting opportunities', completed: false },
      { item: 'Optimize font loading (preload, font-display: swap)', completed: false },
      { item: 'Implement route-based code splitting', completed: false },
      { item: 'Lazy load below-the-fold images and components', completed: false },
      { item: 'Reduce Cumulative Layout Shift (CLS)', completed: false },
      { item: 'Run post-optimization Lighthouse audit', completed: false },
      { item: 'Document before/after metrics comparison', completed: false },
    ],
    deadline: '2026-03-05',
    estimatedHours: '15–20 hours',
  },
];
