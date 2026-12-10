export interface OpportunityCategory {
  id: string;
  index: string;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  illustrativeExample: string;
  focusSkills: string[];
  iconName: 'pen' | 'megaphone' | 'search' | 'palette' | 'smartphone';
}

export interface JourneyStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  checklist: string[];
}

export interface BenefitItem {
  index: string;
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
  description: string;
  context: string;
}

export interface GuidancePoint {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const OFFICIAL_LINKS = {
  website: 'https://www.funngro.com/',
  googlePlay: 'https://play.google.com/store/apps/details?id=app.funngro.com',
  appStore: 'https://apps.apple.com/in/app/funngro-gigs-to-earn-online/id1631518174',
  supportEmail: 'mailto:teenlancer@funngro.com',
  supportAddress: 'teenlancer@funngro.com',
  companyLegalName: 'Wishbanc Technologies Private Limited',
} as const;

export const PAGE_METADATA = {
  home: {
    title: 'Funngro | Explore Projects and Build Skills',
    description:
      'Discover project opportunities with Funngro. Explore ways to apply your skills, gain practical experience, and learn through real-world projects.',
    path: '/',
  },
  howItWorks: {
    title: 'How Funngro Works | A Guide for Teenlancers',
    description:
      'Learn how to explore Funngro, understand project opportunities, follow project requirements, and build practical experience.',
    path: '/how-it-works',
  },
} as const;

export const TRUST_VALUE_STATEMENTS = [
  {
    index: '01',
    title: 'Learn by doing',
    description:
      'Move beyond theory by working on structured tasks created by real organizations with clear instructions and deliverables.',
  },
  {
    index: '02',
    title: 'Explore different project types',
    description:
      'Discover areas that match your strengths—from writing and design to social campaigns, user feedback, and app testing.',
  },
  {
    index: '03',
    title: 'Build practical experience',
    description:
      'Develop workplace habits around communication, deadlines, and quality standards while earning verified rewards on completed work.',
  },
] as const;

export const VERIFIED_PLATFORM_FACTS = [
  {
    label: 'Target Community',
    value: 'Ages 14–25 (Teenlancers)',
    note: 'Parental guidance encouraged for younger participants',
  },
  {
    label: 'Joining Cost',
    value: 'Free registration',
    note: 'No upfront joining fee for students to create a profile',
  },
  {
    label: 'Verified Payouts',
    value: 'UPI or Bank Transfer',
    note: 'Processed after project submissions are reviewed and approved',
  },
  {
    label: 'Platform Recognition',
    value: 'Shark Tank India S2',
    note: 'Operated by Wishbanc Technologies Private Limited',
  },
] as const;

export const OPPORTUNITY_CATEGORIES: OpportunityCategory[] = [
  {
    id: 'content-creation',
    index: '01',
    name: 'Content Creation',
    shortDescription:
      'Write articles, product descriptions, scripts, or short-form copy tailored to clear brand briefs.',
    detailedDescription:
      'Companies regularly need relatable, clear writing for blogs, social captions, and student-focused guides. Teenlancers follow tone guidelines, research topics, and submit structured drafts for review.',
    illustrativeExample:
      'Illustrative example: Draft three concise product-feature summaries and a 150-word campus lifestyle blog intro following a provided brand style sheet.',
    focusSkills: ['Writing clarity', 'Audience tone', 'Editing'],
    iconName: 'pen',
  },
  {
    id: 'social-promotion',
    index: '02',
    name: 'Social Media & Brand Promotion',
    shortDescription:
      'Support brand awareness initiatives through authentic reels, campus outreach, or community campaigns.',
    detailedDescription:
      'Brands collaborate with digitally fluent students to share product launches, create short video explainers, or represent campaigns within peer circles while adhering strictly to disclosure and posting guidelines.',
    illustrativeExample:
      'Illustrative example: Create a 30-second vertical product walkthrough video using official brand talking points and required campaign tags.',
    focusSkills: ['Storytelling', 'Digital communication', 'Campaign discipline'],
    iconName: 'megaphone',
  },
  {
    id: 'research-surveys',
    index: '03',
    name: 'Research & Data Tasks',
    shortDescription:
      'Participate in structured consumer surveys, youth feedback studies, and organized market research.',
    detailedDescription:
      'Organizations value honest perspectives from young consumers before launching services. Tasks involve completing detailed questionnaires accurately, benchmarking features, or organizing public information into spreadsheets.',
    illustrativeExample:
      'Illustrative example: Complete a 15-minute product usability survey evaluating navigation clarity on a student finance app.',
    focusSkills: ['Attention to detail', 'Critical observation', 'Structured reporting'],
    iconName: 'search',
  },
  {
    id: 'design-creative',
    index: '04',
    name: 'Design & Creative Work',
    shortDescription:
      'Produce visual assets such as social graphics, presentation layouts, or basic promotional posters.',
    detailedDescription:
      'Students with visual instincts can practice turning written briefs into clean layouts, banner concepts, or slide decks that respect brand colors, typography, and deliverable dimensions.',
    illustrativeExample:
      'Illustrative example: Design two square event announcement graphics matching a brand palette and export them in print-ready and web formats.',
    focusSkills: ['Visual hierarchy', 'Brand consistency', 'Creative iteration'],
    iconName: 'palette',
  },
  {
    id: 'tech-app-testing',
    index: '05',
    name: 'App Testing & Tech Projects',
    shortDescription:
      'Test mobile apps, document user flows, flag bugs, or contribute to technical feedback tasks.',
    detailedDescription:
      'Product teams rely on fresh eyes to verify onboarding flows, identify confusing screens, and report edge-case glitches across everyday smartphones before wide rollouts.',
    illustrativeExample:
      'Illustrative example: Test a new sign-up flow on Android, document three usability observations with screenshots, and submit a concise bug checklist.',
    focusSkills: ['Problem solving', 'Digital literacy', 'Clear bug reporting'],
    iconName: 'smartphone',
  },
];

export const STUDENT_BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Apply classroom learning to real tasks',
    description:
      'Turn writing, math, design, or analytical subjects you study in school and college into tangible deliverables with real briefs.',
  },
  {
    index: '02',
    title: 'Develop communication and collaboration skills',
    description:
      'Practice reading client instructions carefully, asking clarifying questions, and presenting completed work clearly.',
  },
  {
    index: '03',
    title: 'Explore interests and strengths early',
    description:
      'Try different categories—from content and research to visual design or app feedback—before committing to a single career track.',
  },
  {
    index: '04',
    title: 'Build a portfolio of completed work',
    description:
      'Collect verified experience and examples of structured projects that demonstrate initiative beyond academic grades.',
  },
  {
    index: '05',
    title: 'Learn professional expectations safely',
    description:
      'Understand deadlines, quality verification, and responsible financial habits in an environment built for young learners.',
  },
];

export const TEENLANCER_JOURNEY: JourneyStep[] = [
  {
    number: '01',
    title: 'Explore Funngro',
    summary: 'Learn what the platform offers and review eligibility requirements.',
    detail:
      'Begin by reading how Funngro connects Teenlancers (ages 14–25) with companies. Review the official eligibility guidelines, project categories, and safety notes with a parent or guardian if you are under 18.',
    checklist: [
      'Confirm age eligibility and platform rules on funngro.com',
      'Download the official Android or iOS app from verified store listings',
      'Understand that joining as a Teenlancer requires zero upfront fee',
    ],
  },
  {
    number: '02',
    title: 'Set up your profile',
    summary: 'Add accurate details and relevant skills, following official platform instructions.',
    detail:
      'Create your Teenlancer account using accurate personal details and highlight genuine interests—such as writing, graphic design, social media, or app testing. Accurate profiles help match you with suitable tasks.',
    checklist: [
      'Provide truthful age, education, and contact information',
      'Select skill areas you actually want to practice and learn',
      'Review privacy settings and keep sensitive personal details protected',
    ],
  },
  {
    number: '03',
    title: 'Find an opportunity',
    summary: 'Browse available projects and review their requirements.',
    detail:
      'Explore open project listings across available categories. Before applying or accepting a task, read the entire brief—deliverables, formatting rules, timeline, and verification criteria—to ensure it fits your schedule.',
    checklist: [
      'Check deadline feasibility alongside school or college commitments',
      'Confirm you have the tools required to complete the deliverable',
      'Apply only to projects that match your genuine capability and interest',
    ],
  },
  {
    number: '04',
    title: 'Complete the project',
    summary: 'Follow the brief, communicate clearly, and submit work by the stated deadline.',
    detail:
      'Work methodically through each instruction in the brief. Double-check spelling, file formats, and submission requirements before uploading your work through the official Funngro workflow.',
    checklist: [
      'Follow every guideline and formatting rule listed by the brand',
      'Submit original work before the deadline without shortcuts',
      'Keep all project communication inside official platform channels',
    ],
  },
  {
    number: '05',
    title: 'Learn and grow',
    summary: 'Review feedback and use the experience to improve.',
    detail:
      'Once your submission is reviewed and approved by the company, verified rewards can be withdrawn via UPI or bank transfer according to platform rules. Use reviewer notes to sharpen your next project.',
    checklist: [
      'Read approval or revision feedback carefully to improve craft',
      'Track skills practiced and add completed milestones to your portfolio',
      'Withdraw approved earnings securely through supported payout methods',
    ],
  },
];

export const DEVELOPED_SKILLS: SkillItem[] = [
  {
    name: 'Communication',
    description: 'Writing concise updates, interpreting briefs accurately, and aligning tone to an audience.',
    context: 'Practiced across content writing, brand campaigns, and feedback submissions.',
  },
  {
    name: 'Time Management',
    description: 'Balancing academic schedules with realistic project milestones and timely submissions.',
    context: 'Developed whenever deliverables carry clear review windows and deadlines.',
  },
  {
    name: 'Research & Observation',
    description: 'Gathering verified details, comparing user experiences, and summarizing findings cleanly.',
    context: 'Central to market surveys, usability reviews, and informational writing.',
  },
  {
    name: 'Creativity',
    description: 'Translating everyday brand prompts into fresh layouts, scripts, or visual ideas.',
    context: 'Engaged in design concepts, short-form videos, and copywriting.',
  },
  {
    name: 'Digital Literacy',
    description: 'Navigating productivity tools, cloud documents, media exports, and app testing checklists.',
    context: 'Strengthened across mobile, web, and creative workflow tasks.',
  },
  {
    name: 'Problem Solving',
    description: 'Spotting unclear user flows, troubleshooting formatting issues, and adapting to feedback.',
    context: 'Essential during app testing, bug reporting, and campaign revisions.',
  },
  {
    name: 'Professional Accountability',
    description: 'Respecting originality, meeting agreed standards, and taking ownership of submitted work.',
    context: 'Built steadily across repeated, verified project experiences.',
  },
];

export const GUIDANCE_AND_TRUST_POINTS: GuidancePoint[] = [
  {
    index: '01',
    title: 'Read project requirements carefully',
    description:
      'Every project has specific instructions, timelines, and approval criteria. Only start tasks whose rules and expectations you understand completely.',
  },
  {
    index: '02',
    title: 'Share accurate information',
    description:
      'Use truthful details during registration and project submissions. Misrepresentation or automated submissions violate platform rules.',
  },
  {
    index: '03',
    title: 'Protect personal information',
    description:
      'Never share private passwords, banking PINs, OTPs, or sensitive family details outside official verification workflows.',
  },
  {
    index: '04',
    title: 'Involve a parent or guardian',
    description:
      'Younger teens are encouraged to review opportunities, time commitments, and payout setup together with a parent or guardian.',
  },
  {
    index: '05',
    title: 'Verify official policies and support',
    description:
      'Always read the official Terms, Privacy Policy, and eligibility guidance on funngro.com, and report concerns directly to teenlancer@funngro.com.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-funngro',
    question: 'What is Funngro?',
    answer:
      'Funngro (operated by Wishbanc Technologies Private Limited) is a youth-focused platform that connects students and young adults—called Teenlancers—with companies offering structured project opportunities across areas like content creation, social campaigns, research, design, and app testing.',
    featuredOnHome: true,
  },
  {
    id: 'who-can-join',
    question: 'Who can join as a Teenlancer?',
    answer:
      'Funngro is built primarily for students and young people aged 14 to 25. Registration as a Teenlancer is free with no joining fee. Younger teens are encouraged to participate with parental guidance and review official age and eligibility terms on funngro.com before starting.',
    featuredOnHome: true,
  },
  {
    id: 'how-to-find-project',
    question: 'How do I find a project?',
    answer:
      'After downloading the official Funngro app and setting up an accurate profile with your interests and skills, you can browse listed opportunities by category, read each brief carefully, and apply for tasks that fit your schedule and capabilities.',
    featuredOnHome: true,
  },
  {
    id: 'project-types',
    question: 'What kinds of projects are available?',
    answer:
      'Available categories on Funngro include content creation, social media and brand promotion, surveys and market research, design and creative work, and app testing or technology feedback tasks. Exact listings vary depending on active company briefs.',
    featuredOnHome: true,
  },
  {
    id: 'need-experience',
    question: 'Do I need prior work experience before starting?',
    answer:
      'No prior corporate experience is required to get started. Many beginner-friendly projects are designed so students can apply everyday skills—such as clear writing, careful observation, or digital familiarity—while learning professional workflows. Availability and selection depend on each project brief.',
  },
  {
    id: 'project-suitability',
    question: 'How do I know whether a project is suitable for me?',
    answer:
      'Read the entire project brief before accepting: check the required deliverable, time needed, submission deadline, and approval conditions. Choose tasks that match your genuine skills and leave plenty of room for your school or college studies.',
  },
  {
    id: 'payouts-and-verification',
    question: 'How do project verification and payouts work?',
    answer:
      'Submitted work is reviewed against the brief requirements by the participating company. Once approved, rewards are credited to your account and can be withdrawn via UPI or bank transfer in accordance with official Funngro payout and verification policies. Earnings are never guaranteed without verified completion.',
  },
  {
    id: 'safety-and-privacy',
    question: 'Where can I find official safety, eligibility, and privacy information?',
    answer:
      'You can review the official Terms & Conditions and Privacy Policy directly on funngro.com. If you ever encounter suspicious requests or need assistance, contact the official Teenlancer support team at teenlancer@funngro.com.',
  },
];
