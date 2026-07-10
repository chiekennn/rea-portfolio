export type ServiceItem = {
  title: string
  description: string
}

export type Project = {
  name: string
  category: string
  image: string
}

export type WorkExperience = {
  company: string
  title: string
  period: string
  description: string
}

export type EducationItem = {
  degree: string
  school: string
  period: string
  details: string
}

export type ResumeDetails = {
  summary: string
  tools: string[]
  workExperience: WorkExperience[]
  education: EducationItem[]
  languages: string[]
  certifications: string[]
}

export type ProcessStep = {
  step: string
  title: string
  description: string
}

export type Stat = {
  value: string
  label: string
}

export type Persona = {
  id: string
  tab: string
  role: string
  tagline: string
  intro: string
  script: string
  services: ServiceItem[]
  projects: Project[]
  process: ProcessStep[]
  howIWork: string
  stats: Stat[]
  resume?: ResumeDetails
}

export const personas: Persona[] = [
  {
    id: 'va',
    tab: 'Virtual Assistant',
    role: 'General Virtual Assistant',
    tagline: 'Support that gives you back your time.',
    intro:
      'A detail-oriented virtual assistant with strong admin assistant abilities, bringing speed, accuracy, and professionalism to every task while keeping clients informed and supported at all times.',
    script: 'Quick comprehension. Accurate execution. Fewer reworks.',
    services: [
      { title: 'Email & Calendar Management', description: 'High-volume inboxes, scheduling, and follow-ups.' },
      { title: 'Payroll & Invoicing', description: 'Accurate timesheets, deductions, and billing support.' },
      { title: 'Lead Generation', description: 'LinkedIn and email outreach for qualified prospects.' },
      { title: 'Data Entry & Documentation', description: 'Careful records, compliance, and file organization.' },
    ],
    projects: [],
    process: [
      { step: '01', title: 'Assess', description: 'Learning your workflow, tools, and daily priorities.' },
      { step: '02', title: 'Organize', description: 'Cleaning up systems, records, and recurring tasks.' },
      { step: '03', title: 'Support', description: 'Handling admin work with speed and precision.' },
      { step: '04', title: 'Improve', description: 'Keeping communication clear and processes efficient.' },
    ],
    howIWork:
      'A calm, reliable partnership built on quick comprehension, careful execution, and proactive communication so nothing slips through the cracks.',
    stats: [
      { value: '7', label: 'Roles Supported' },
      { value: '3+', label: 'Years of Experience' },
      { value: '2', label: 'Languages' },
      { value: '1', label: 'NCII Certification' },
    ],
    resume: {
      summary:
        'A detail-oriented virtual assistant with strong admin assistant abilities. Takes pride in speed, accuracy, and professionalism while building client relationships and keeping everyone informed at all times.',
      tools: [
        'QuickBooks',
        'Google Workspace',
        'Go-High-Level',
        'CRM Apps',
        'Notion',
        'Trello',
        'Canva',
        'CapCut',
        'Zenmaid',
        'Indeed',
        'LinkedIn',
        'Calendar Apps',
        'Airbnb',
        'Booking.com',
        'DocuSign',
        'Stripe',
      ],
      workExperience: [
        {
          company: "Eula's Taytay Tiangge Collection",
          title: 'Social Media Manager',
          period: 'January 2022 - March 2022',
          description:
            'Created, scheduled, and managed content across Facebook, Instagram, and TikTok while engaging audiences, monitoring analytics, and implementing strategies to increase brand visibility and online engagement.',
        },
        {
          company: 'Bozeman 5 Star Cleaning / Mesa 5 Star Cleaning',
          title: 'Virtual / Executive Assistant',
          period: 'March 2022 - May 2025',
          description:
            'Managed high volumes of email, responded to client inquiries, filtered important messages, and handled timely follow-ups. Supported file management, invoicing, report preparation, document organization, daily operations, and accurate payroll processing.',
        },
        {
          company: 'Hacienda de Hard LLC',
          title: 'Executive Assistant',
          period: 'November 2022 - May 2023',
          description:
            'Provided executive-level support with financial tasks, including accurate encoding of tax-related data into spreadsheets and accounting systems while maintaining confidentiality, timely submission, and proper documentation.',
        },
        {
          company: 'Lara Media',
          title: 'Copy Writer / Virtual Assistant',
          period: 'October 2022 - October 2023',
          description:
            'Created persuasive copy for social posts, email campaigns, and website content, supported content planning and editorial calendars, and researched target audiences to align writing with brand tone.',
        },
        {
          company: 'Laced Marketing LLC',
          title: 'Transcriptor / Virtual Assistant',
          period: 'December 2023 - February 2024',
          description:
            'Provided accurate and timely transcription services for marketing-related audio and video content to support client campaigns.',
        },
        {
          company: 'Specialty Coaching Academy',
          title: 'Lead Generation Specialist',
          period: 'November 2024 - March 2025',
          description:
            'Generated qualified leads through LinkedIn and email outreach, maintained organized prospect lists, and crafted tailored messages to drive consistent lead flow for coaching programs.',
        },
        {
          company: 'e-Konek Philippines',
          title: 'Data Encoder',
          period: 'June 2025 - July 2025',
          description:
            'Encoded client information into the Client Profile Registration System for importers, exporters, and brokers while ensuring compliance with Bureau of Customs requirements and coordinating documentation for account activation and renewal.',
        },
      ],
      education: [
        {
          degree: 'Bachelor in Science in Information Technology',
          school: 'University of Sto. Thomas (UST)',
          period: 'August 2019 - March 2021',
          details: 'Relevant coursework in Information Technology.',
        },
      ],
      languages: ['English', 'Tagalog'],
      certifications: ['Computer Hardware Servicing NCII'],
    },
  },
  {
    id: 'smm',
    tab: 'Social Media Manager',
    role: 'Social Media Manager',
    tagline: 'Content that connects and converts.',
    intro:
      'A creative social media manager building magnetic brand presence across platforms — strategy, storytelling and community that turn followers into loyal fans.',
    script: 'Let your brand shine.',
    services: [
      { title: 'Content Strategy', description: 'Data-driven plans tailored to your audience.' },
      { title: 'Feed & Reels Design', description: 'Scroll-stopping visuals with a cohesive look.' },
      { title: 'Community Management', description: 'Engagement that builds real relationships.' },
      { title: 'Analytics & Growth', description: 'Reporting that turns insights into action.' },
    ],
    projects: [
      { name: 'Bloom & Co', category: 'Instagram Growth', image: '/images/work-2.png' },
      { name: 'Nova Beauty', category: 'Campaign Launch', image: '/images/work-1.png' },
      { name: 'Coastline', category: 'Brand Storytelling', image: '/images/work-4.png' },
      { name: 'Pulse Fit', category: 'Reels Strategy', image: '/images/work-3.png' },
    ],
    process: [
      { step: '01', title: 'Discover', description: 'Learning your brand voice, audience and goals.' },
      { step: '02', title: 'Strategize', description: 'Crafting a content plan with clear direction.' },
      { step: '03', title: 'Create', description: 'Producing beautiful posts, reels and captions.' },
      { step: '04', title: 'Grow', description: 'Optimizing with analytics for real results.' },
    ],
    howIWork:
      'A collaborative approach that keeps your brand consistent, authentic and impossible to scroll past — every single post.',
    stats: [
      { value: '2M+', label: 'Impressions Generated' },
      { value: '6+', label: 'Years Creating Content' },
      { value: '50+', label: 'Brands Grown' },
      { value: '3x', label: 'Avg. Engagement Lift' },
    ],
  },
  {
    id: 'ai',
    tab: 'AI Automation Specialist',
    role: 'AI Automation Specialist',
    tagline: 'Smart systems that work while you sleep.',
    intro:
      'An AI automation specialist designing intelligent workflows and integrations that eliminate busywork, connect your tools, and let your business scale effortlessly.',
    script: 'Automate the ordinary.',
    services: [
      { title: 'Workflow Automation', description: 'Connecting your apps into seamless flows.' },
      { title: 'AI Chatbots & Agents', description: 'Custom assistants trained on your data.' },
      { title: 'Data Pipelines', description: 'Automated collection, cleanup and reporting.' },
      { title: 'Integration Consulting', description: 'The right stack for scalable growth.' },
    ],
    projects: [
      { name: 'FlowForge', category: 'Zapier & Make', image: '/images/work-3.png' },
      { name: 'AskAura', category: 'AI Support Agent', image: '/images/work-4.png' },
      { name: 'DataDrift', category: 'ETL Pipeline', image: '/images/work-1.png' },
      { name: 'AutoDesk', category: 'Ops Automation', image: '/images/work-2.png' },
    ],
    process: [
      { step: '01', title: 'Audit', description: 'Mapping repetitive tasks and bottlenecks.' },
      { step: '02', title: 'Design', description: 'Architecting automations and AI workflows.' },
      { step: '03', title: 'Build', description: 'Implementing, testing and connecting tools.' },
      { step: '04', title: 'Scale', description: 'Monitoring and expanding as you grow.' },
    ],
    howIWork:
      'A systems-first mindset that turns hours of manual work into reliable, self-running processes — measurable, secure and built to last.',
    stats: [
      { value: '900+', label: 'Hours Automated' },
      { value: '4+', label: 'Years in Automation' },
      { value: '35+', label: 'Systems Deployed' },
      { value: '100%', label: 'Focus on Efficiency' },
    ],
  },
]

export const contact = {
  email: 'hello@rea.com',
  site: 'www.rea.com',
  location: 'Remote · Worldwide',
}
