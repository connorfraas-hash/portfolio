export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  problemOverview: {
    problem: string;
    user: string;
  };
  workflowInsight?: string;
  solutionOverview: string;
  impact: string[];
  whatILearned?: string[];
  screenshotCount?: number;
  externalLink?: string;
  screenshotPaths?: string[];
  // Legacy fields for backwards compatibility
  oneLiner?: string;
  bullets?: string[];
  architecture?: any;
  whatIDid?: string[];
  nextSteps?: string[];
}

export const caseStudies: Record<string, CaseStudy> = {
  'authorcommand': {
    slug: 'authorcommand',
    title: 'AuthorCommand',
    subtitle: 'AI-assisted manuscript analysis tool for non-fiction authors.',
    problemOverview: {
      problem:
        'Nonfiction authors need comprehensive editorial feedback across multiple dimensions: narrative structure, logical flow, voice consistency, reader experience, and market positioning. Traditional editorial review is expensive ($5k-$15k), time-consuming (4-8 weeks), and often produces inconsistent feedback that makes prioritization difficult.',
      user:
        'Nonfiction authors working on book-length manuscripts who need professional editorial analysis but cannot afford or wait for traditional editorial services.',
    },
    workflowInsight:
      'The core issue wasn&apos;t just cost—it was the workflow bottleneck. Authors needed objective feedback quickly to iterate, but the traditional editorial process created weeks of delay. By breaking down the editorial review into structured analytical lenses, I could create a system that delivers insights immediately while maintaining depth.',
    solutionOverview:
      'Built a multi-view analysis system that processes entire manuscripts and provides structured editorial insights. The system analyzes content from different perspectives—structure, logic, voice, reader experience—and synthesizes insights into actionable reports. Authors upload their manuscript, track progress in real-time, and receive formatted reports they can use immediately to improve their work.',
    impact: [
      'Authors get professional editorial feedback in hours instead of weeks',
      'Makes editorial analysis accessible at $50-$100 vs. $5k-$15k traditional cost',
      'Provides consistent, structured feedback that eliminates conflicting opinions',
      'Surfaces actionable insights across multiple dimensions simultaneously',
      'Enables authors to iterate on manuscripts faster with objective feedback',
    ],
    whatILearned: [
      'How to structure complex analysis workflows into clear, actionable outputs',
      'The importance of presenting multiple analytical perspectives rather than a single summary',
      'How to design systems that handle large documents efficiently while maintaining context',
      'Working directly with authors taught me how to translate technical capabilities into user value',
      'Using AI to accelerate building while maintaining quality and depth of insight',
    ],
    screenshotCount: 4,
    screenshotPaths: [
      '/screenshots/authorcommand-1.png',
      '/screenshots/authorcommand-2.png',
      '/screenshots/authorcommand-3.png',
      '/screenshots/authorcommand-4.png',
    ],
  },
  'ptconnect': {
    slug: 'ptconnect',
    title: 'PTConnect (Prototype)',
    subtitle: 'Prototype system designed to simplify PT clinic workflows and reduce repetitive documentation work.',
    problemOverview: {
      problem:
        'Physical therapists spend 30-40% of their time on documentation—detailed notes, exercise plan updates, progress tracking, and insurance-compliant paperwork. This documentation burden leads to burnout, reduced patient care time, and inconsistent quality. Traditional EMR systems are clunky and don&apos;t leverage AI to reduce manual work.',
      user:
        'Physical therapists in small to mid-size practices who are overworked and need to reduce documentation time while maintaining clinical quality and compliance.',
    },
    workflowInsight:
      'The real problem was cognitive overhead. Therapists were doing the same repetitive documentation tasks over and over—taking notes during visits, translating those into structured formats, updating exercise plans. By understanding their actual workflow, I could identify where AI assistance would have the most impact without disrupting their clinical judgment.',
    solutionOverview:
      'Built an AI-assisted documentation platform that generates personalized exercise plans and visit summaries from patient profiles and visit logs. The system processes clinical notes, creates structured documentation, and generates personalized exercise recommendations. The interface prioritizes speed with minimal clicks and fast load times. All AI-generated content is reviewable and editable before saving, ensuring clinical accuracy.',
    impact: [
      'Reduces documentation time by 60% (2 hours → 45 minutes per day per therapist)',
      'Improves job satisfaction and reduces clinician burnout',
      'Increases patient care time by allowing therapists to focus on treatment',
      'Reduces documentation errors through AI consistency checks',
      'Enables better patient outcomes through more consistent exercise plan updates',
    ],
    whatILearned: [
      'How to design interfaces for busy professionals—speed and clarity matter more than features',
      'The importance of human-in-the-loop workflows when dealing with clinical content',
      'How to extract structured data from natural language notes while preserving nuance',
      'Working with healthcare workflows taught me about compliance constraints and safety considerations',
      'Using AI to remove repetitive work while keeping humans in control of important decisions',
    ],
    screenshotCount: 4,
    screenshotPaths: [
      '/screenshots/ptconnect-1.png',
      '/screenshots/ptconnect-2.png',
      '/screenshots/ptconnect-3.png',
      '/screenshots/ptconnect-4.png',
    ],
  },
  'bluehairdigital': {
    slug: 'bluehairdigital',
    title: 'BlueHareDigital.com',
    subtitle: 'Modern small-business website focused on clear services and a credible online presence.',
    problemOverview: {
      problem:
        'The business needed a clean, modern web presence that clearly explained what it does and made it easy for people to get in touch.',
      user:
        'Small business owners and potential clients who need clarity on services, pricing, and how to get started.',
    },
    workflowInsight:
      'I focused on keeping the homepage simple, leading with what the business offers, who it serves, and how to contact them, instead of clutter and jargon.',
    solutionOverview:
      'A modern single-page site with clear sections for services, context, and contact, using a clean layout and straightforward copy so visitors immediately understand what the company does.',
    impact: [
      'The business now has a professional, focused online presence that feels modern and is easy to share with prospects.',
    ],
    whatILearned: [
      'How important it is to reduce friction in messaging, structure content for quick scanning, and keep design aligned with what a real small business actually needs instead of overcomplicating it.',
    ],
    screenshotCount: 4,
    screenshotPaths: [
      '/screenshots/bluehairdigital-1.png',
      '/screenshots/bluehairdigital-2.png',
      '/screenshots/bluehairdigital-3.png',
      '/screenshots/bluehairdigital-4.png',
    ],
  },
  'sevenlaws': {
    slug: 'sevenlaws',
    title: 'Seven Laws of Intuitive Leadership (Book Website)',
    subtitle: 'Book website built directly from the manuscript to introduce the core ideas and guide readers.',
    problemOverview: {
      problem:
        'An author needed a professional website to support their upcoming book launch. The site needed to introduce the book, provide background on the author, and create a way for readers to stay updated on the launch. It needed to feel professional and aligned with the book&apos;s content and tone.',
      user:
        'Potential readers, book reviewers, and people interested in leadership content who need to learn about the book and connect with the author.',
    },
    workflowInsight:
      'The challenge was translating a book manuscript into a website structure. Books have chapters and narratives; websites need clear navigation and scannable content. By identifying the key messages and value propositions from the manuscript, I could structure the site to introduce readers to the book&apos;s concepts while building anticipation for the launch.',
    solutionOverview:
      'Built a clean, professional website that presents the book, introduces the author, and provides a way for readers to stay connected. The design reflects the book&apos;s tone and subject matter, creating a cohesive experience from manuscript to website. The site is optimized for readability and makes it easy for visitors to learn about the book and sign up for updates.',
    impact: [
      'Creates professional online presence aligned with the book&apos;s content and tone',
      'Provides clear way for potential readers to learn about the book and author',
      'Establishes platform for book launch and reader engagement',
      'Enables author to showcase expertise and build audience before publication',
      'Creates cohesive experience that reflects the book&apos;s messaging',
    ],
    whatILearned: [
      'How to translate book content into effective web structure—different mediums need different approaches',
      'The importance of maintaining consistent tone and messaging across formats',
      'How to design for content that will evolve as the book launch approaches',
      'Working with authors taught me how to present complex ideas clearly and accessibly',
      'Building sites that serve both current readers and those discovering the content later',
    ],
    screenshotCount: 4,
    screenshotPaths: [
      '/screenshots/sevenlaws-1.png',
      '/screenshots/sevenlaws-2.png',
      '/screenshots/sevenlaws-3.png',
      '/screenshots/sevenlaws-4.png',
    ],
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}

export function getAllCaseStudySlugs(): string[] {
  return Object.keys(caseStudies);
}
