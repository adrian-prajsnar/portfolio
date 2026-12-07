/**
 * Everything personal about the site lives here: edit this file to make the
 * portfolio yours. Projects are separate MDX files in src/content/projects.
 * Source material for this content: private/profile.md (git-ignored).
 */

export interface SocialLink {
  label: string;
  href: string;
}

type Month = '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12';

/**
 * A year ("2021") or a year and month ("2025-11"), as in ISO 8601. The build
 * also checks the format (src/lib/format.ts), since the type cannot pin the year.
 */
export type PartialDate = `${number}` | `${number}-${Month}`;

/** `end` is left out while the period is ongoing. */
export interface Period {
  start: PartialDate;
  end?: PartialDate;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: Period;
  summary: string;
}

export interface EducationItem {
  school: string;
  /** Kind of qualification, e.g. "Bachelor’s degree". */
  studyType: string;
  /** Field of study; left out when the qualification names it already (e.g. "IT Technician"). */
  area?: string;
  period: Period;
}

export interface Language {
  language: string;
  /** CEFR level, e.g. "B2"; left out for a native language. */
  fluency?: string;
}

const givenName = 'Adrian';
const familyName = 'Prajsnar';

export const site = {
  /** Full name as displayed. The parts are kept for the vCard and the email greeting. */
  name: `${givenName} ${familyName}`,
  givenName,
  familyName,
  role: 'Software Engineer',
  location: {
    city: 'Kraków',
    country: 'Poland',
    /** ISO 3166-1 alpha-2, for structured data. */
    countryCode: 'PL',
    /** Shown to readers as is; not an IANA time zone ID. */
    timezoneLabel: 'Central European Time',
  },
  /**
   * Document status line. `open: true` adds the accent dot and switches the
   * contact copy to "open to new roles".
   */
  status: { label: 'Software Engineer at GuestSage', open: false },
  email: 'adrian.prajsnar11@gmail.com',
  /** Path inside /public (e.g. '/cv.pdf'), or null to hide the CV link. */
  cv: null as string | null,
  /**
   * Public repository of this site, e.g. 'https://github.com/adrian-prajsnar/portfolio'.
   * When set, X-ray mode links every annotated section to its source file.
   */
  sourceRepo: 'https://github.com/adrian-prajsnar/portfolio' as string | null,
  sourceBranch: 'main',

  /** The opening paragraph of the document: who you are and what you do. */
  abstract:
    'Software engineer in Kraków with nearly three years of commercial experience building products for hospitality, banking and B2B companies. I started in React and TypeScript and now work across the stack, from interfaces to Node.js and ASP.NET services, integrations and databases, owning features from the first mockup to production.',

  /** Default SEO description, used when a page does not provide its own. */
  description:
    'Adrian Prajsnar, Software Engineer in Kraków: full-stack products for hospitality, banking and B2B, in React, TypeScript, Node.js and ASP.NET.',

  /** Listed in the document header so skimmers see it immediately. */
  primaryStack: ['TypeScript', 'React', 'Node.js', 'Next.js', 'React Native', 'ASP.NET', 'PostgreSQL'],

  profile: {
    statement:
      'I started programming in September 2022 and have been shipping commercial software since January 2024. My roots are in React and TypeScript, but I am happiest when I understand the whole system: the API contract behind a screen, the workflow behind a form, the release pipeline behind an app. Today I own complex hospitality features across the stack, and outside work I build and release my own products end to end.',
    facts: [
      { label: 'Commercial experience', value: 'Since 2024' },
      { label: 'Industries', value: 'Hospitality, banking, B2B' },
    ],
    offTheClock:
      'I have played football since childhood and now play in a regional league in Kraków. I also go to the gym, run and cycle, and I enjoy reading and learning new things.',
  },

  experience: [
    {
      company: 'GuestSage',
      role: 'Software Engineer',
      period: { start: '2025-11' },
      summary:
        'Hospitality software for large hotels in Poland and upscale US vacation resorts. I own the frontend of a Revenue Management System, lead frontend work on Call Center reservation management, shape architecture with the backend team and pick up ASP.NET tasks.',
    },
    {
      company: 'TUATARA',
      role: 'Junior Software Engineer',
      period: { start: '2025-01', end: '2025-10' },
      summary:
        'Leasing software for one of Poland’s largest banks, in a pnpm/Turborepo monorepo of microservices. Built a Node.js connector that automates applicant risk checks and approval routing, and shipped React, GraphQL and Camunda features.',
    },
    {
      company: 'Freelance',
      role: 'Software Engineer, part-time',
      period: { start: '2024-01', end: '2025-12' },
      summary:
        'Built and shipped a full-stack Next.js e-commerce store that is live and selling, and the entire frontend of a B2B machine-learning analytics platform.',
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      school: 'University of the National Education Commission, Kraków',
      studyType: 'Bachelor’s degree',
      area: 'Social Economy',
      period: { start: '2021', end: '2024' },
    },
    {
      school: 'Technical Electrical School No. 8, Kraków',
      studyType: 'IT Technician',
      period: { start: '2015', end: '2019' },
    },
  ] satisfies EducationItem[],

  languages: [{ language: 'Polish' }, { language: 'English', fluency: 'B2' }] satisfies Language[],

  /** Grouped skills; the first group is what I use daily, the rest supports it. */
  toolbox: [
    { group: 'Core', items: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Next.js', 'HTML', 'CSS'] },
    {
      group: 'Frontend & mobile',
      items: ['React Native', 'Expo', 'TanStack Query', 'Redux Toolkit', 'Zustand', 'Tailwind CSS', 'Material UI', 'Mantine', 'styled-components', 'Accessibility (WCAG)', 'SEO'],
    },
    {
      group: 'Backend & data',
      items: ['Express', 'ASP.NET', 'REST', 'GraphQL', 'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Prisma', 'TypeORM', 'Supabase', 'Camunda', 'Kafka', 'RabbitMQ', 'Microservices'],
    },
    { group: 'Testing', items: ['Vitest', 'Jest', 'React Testing Library', 'Playwright'] },
    {
      group: 'Delivery',
      items: ['Git', 'GitHub Actions', 'Jenkins', 'TeamCity', 'Docker', 'Kubernetes', 'Google Cloud', 'pnpm', 'Turborepo', 'Jira'],
    },
  ],

  method: {
    principles: [
      {
        title: 'Own it end to end',
        text: 'From requirements and API contracts to tests and the production release. A feature is done when it works for the people using it.',
      },
      {
        title: 'Ask early',
        text: 'I would rather clarify a business rule on day one than rebuild a screen on day ten.',
      },
      {
        title: 'Understand the system',
        text: 'I trace data flows across layers before changing them, and I am comfortable in unfamiliar codebases.',
      },
      {
        title: 'Keep it maintainable',
        text: 'Readable, consistent code that follows the conventions already there. Pragmatic over clever.',
      },
    ],
    ai: 'I use AI agents as part of my daily engineering, not as autocomplete. I build my own agents, skills and workflows with Claude Code, Cursor, Codex and MCP. My usual loop is to plan with one model, implement with another and review with a model from a different family, so the reviewer does not just agree with its own assumptions. I judge tools on output quality, speed and cost, and keep orchestration as light as the task allows.',
  },

  socials: [
    { label: 'GitHub', href: 'https://github.com/adrian-prajsnar' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adrian-prajsnar' },
  ] satisfies SocialLink[],
};
