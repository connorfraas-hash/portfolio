// Updated by AI: Upgraded tone to intelligent, professional personality - analyst-ready clarity while maintaining authentic voice

import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-navy">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center text-sm sm:text-base md:text-lg text-[var(--text-secondary)] mb-8 sm:mb-12 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)] rounded"
          aria-label="Navigate back to Home page"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        {/* Header Section */}
        <section className="mt-8 sm:mt-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 sm:mb-6 leading-tight">
            About
          </h1>
          <p className="text-base md:text-lg text-[var(--text-secondary)] mb-8 max-w-3xl leading-relaxed">
            Early-career AI analyst with high upside, high discipline, and a systems-thinking mindset.
          </p>
        </section>

        {/* Identity */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Who I Am</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              I&apos;m 21, and I focus intensely on understanding how systems work. I spend my time analyzing AI systems, mapping operational workflows, and building prototypes that help me understand complex problems. I&apos;m drawn to the intersection of AI and operations—how intelligent systems can improve decision-making, reduce friction, and enhance human capability.
            </p>
          </div>
        </section>

        {/* Goals */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">What I&apos;m Trying to Do</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              I&apos;m an early-career AI analyst focused on operational workflow analysis and AI systems design. My goal is to work on systems that matter: analyzing how AI can improve workflows, designing solutions that address real operational problems, and helping teams make better decisions through structured thinking and practical AI application.
            </p>
          </div>
        </section>

        {/* Strengths */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">What I Bring</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              My strengths come from the work I&apos;ve done independently:
            </p>
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>
                <strong>Systems Thinking:</strong> I break down complex problems into clear components, identify relationships and dependencies, and design solutions that address root causes rather than symptoms.
              </li>
              <li>
                <strong>Process Mapping:</strong> I analyze workflows end-to-end, identify bottlenecks, and understand how different parts of a system interact. PTConnect taught me how to map operational processes; AuthorCommand showed me how to design analytical systems with multiple coordinated components.
              </li>
              <li>
                <strong>Prompt Engineering & Workflow Analysis:</strong> I understand how to structure prompts, design multi-engine architectures, and improve model reasoning through better instructions. This comes from building real systems and iterating until they work reliably.
              </li>
              <li>
                <strong>Requirements Analysis:</strong> I gather requirements by understanding business needs, mapping user workflows, and translating insights into clear technical specifications.
              </li>
            </ul>
            <p>
              These aren&apos;t theoretical skills—they come from building actual systems and learning through iteration. I&apos;m disciplined, reliable, and committed to continuous improvement.
            </p>
          </div>
        </section>

        {/* How I Learn */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">How I Learn</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              Self-driven experimentation and continuous learning with modern AI tools and systems. I study the capabilities and limitations of large language models, evaluate new releases from OpenAI, and explore applied workflows using:
            </p>
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>OpenAI API & Assistants API</li>
              <li>Embedding models & vector search workflows</li>
              <li>Prompt engineering frameworks</li>
              <li>Lightweight automation tools (Python + API chains)</li>
              <li>Model evaluation techniques</li>
              <li>Real-world workflow simulation and prototyping</li>
            </ul>
            <p>
              My projects (PTConnect, AuthorCommand, freelance tooling) were built independently—not as demos, but as attempts to understand how real systems behave, where AI breaks, and how to architect around constraints.
            </p>
          </div>
        </section>

        {/* How I Work With a Team */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">How I Work With a Team</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              I prefer small, focused teams. I&apos;m comfortable taking ownership of complex problems, reading documentation, and iterating until solutions ship. I value mentorship and feedback; I want to be the junior analyst who makes senior people&apos;s lives easier by delivering reliable work.
            </p>
            <p>
              I approach problems analytically: understand the system, map the workflow, identify the bottlenecks, design solutions that address root causes. I don&apos;t jump to solutions—I analyze first, then build. I&apos;m capable with AI tools, fast at learning, and I&apos;ve put significant time into real projects that demonstrate my ability to deliver results.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
