// Updated by AI: Standardized colors and improved responsiveness

import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-navy">
      <Navbar />
      
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="text-center space-y-6 sm:space-y-8 pt-16 sm:pt-20">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold text-white leading-tight px-2">
            Connor Fraas
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed px-4">
            Early-career AI analyst focused on operational workflow analysis and AI systems design.
          </p>
          <p className="text-base sm:text-lg md:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed px-4">
            I map complex processes, identify bottlenecks, and design AI-driven solutions that improve decision-making and reduce operational friction. Below are projects that demonstrate how I think and work.
          </p>
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
            <Link
              href="/projects"
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white font-semibold rounded-lg transition-colors duration-200 text-sm sm:text-base"
            >
              View Projects
            </Link>
            {/* TODO: Add resume PDF link when available */}
            <span className="inline-block px-6 sm:px-8 py-3 sm:py-4 border border-[var(--border-accent)] text-[var(--text-muted)] font-semibold rounded-lg cursor-not-allowed opacity-50 text-sm sm:text-base">
              Download Resume
            </span>
          </div>
        </div>
      </section>

      {/* How I Work Section */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-8 sm:mb-12 text-center px-4">
          How I Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto px-4">
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="text-[var(--accent-primary)] mr-3 mt-1 flex-shrink-0 text-lg">•</span>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                I design multi-engine AI systems and structure prompts for consistent outputs. I build interfaces that make complex AI workflows usable, connecting UI components to API layers with clear data flow and error handling.
              </p>
            </div>
            <div className="flex items-start">
              <span className="text-[var(--accent-primary)] mr-3 mt-1 flex-shrink-0 text-lg">•</span>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                I read documentation, debug systematically, and iterate until systems behave reliably. I approach projects as internal tools that need to solve real operational problems, not demonstrations.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start">
              <span className="text-[var(--accent-primary)] mr-3 mt-1 flex-shrink-0 text-lg">•</span>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                I map workflows end-to-end, identify bottlenecks, and design solutions that address root causes. Every feature serves a clear operational purpose grounded in analysis of actual user needs.
              </p>
            </div>
            <div className="flex items-start">
              <span className="text-[var(--accent-primary)] mr-3 mt-1 flex-shrink-0 text-lg">•</span>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                I want to work on business-critical AI workflows and analytics. I&apos;m interested in internal tools, operational systems, and anything that helps teams make better decisions through structured analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center">
          <Link
            href="/projects"
            className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white font-semibold rounded-lg transition-colors duration-200 text-sm sm:text-base"
          >
            View Projects
          </Link>
        </div>
      </section>
    </main>
  );
}
