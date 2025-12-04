// Updated by AI: Standardized colors and improved responsiveness

import Navbar from '@/components/Navbar';
import Link from 'next/link';

const projects = [
  {
    slug: 'ptconnect',
    title: 'PT Connect (Prototype)',
    description: 'A PT clinic workflow and patient-intelligence prototype. I designed a unified system where admins, therapists, and patients each have focused views: patient-reported pain tracking, analytics dashboards, messaging, and admin tooling. Solo project—I designed interactions, prompts, and flows myself, treating it like an internal product for a real clinic.',
  },
  {
    slug: 'author-command',
    title: 'AuthorCommand Console',
    description: 'AI editorial analysis engine for long-form nonfiction. Multi-engine map-reduce analysis with cross-chapter consistency checks and structured report generation. I designed a system that analyzes full-length manuscripts for structure, logic, clarity, and market positioning: prompts, engines, progress tracking, and UX that makes an intimidating process feel simple.',
  },
  {
    slug: 'website-freelancing',
    title: 'Website & Freelancing',
    description: 'Conversion-focused interface analysis across three client projects: direct-response landing pages, digital services sites, and professional portfolios. I analyzed user behavior data, mapped conversion funnels, and designed interfaces based on quantitative analysis and systematic iteration.',
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gradient-navy">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header */}
        <div className="mb-12 sm:mb-16 pt-16 sm:pt-20 px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-6">
            Projects
          </h1>
        </div>

        {/* Projects Grid - Responsive: 1 column mobile, 2 columns tablet, 3 columns desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 px-4">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col h-full rounded-xl bg-[var(--bg-card)]/60 border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)]"
            >
              <div className="p-6 sm:p-8 flex flex-col h-full">
                <h2 className="text-lg sm:text-xl font-semibold text-white mb-3 sm:mb-4 group-hover:text-[var(--accent-primary)] transition-colors">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed mb-4 sm:mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex items-center text-sm font-medium text-[var(--accent-primary)] mt-auto">
                  View Project
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Additional Work Note */}
        <div className="text-center text-sm text-[var(--text-muted)] mt-8 px-4">
          Additional work available upon request — including workflow analyses, AI prototypes, and private client builds.
        </div>
      </div>
    </main>
  );
}
