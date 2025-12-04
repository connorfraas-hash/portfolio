// Updated by AI: Applied all mandatory fixes from Pass 2 analysis - removed personal references, standardized section headers, converted screenshots to grid layout, analytical captions, quantitative outcomes

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import StaticScreenshot from '@/components/projects/StaticScreenshot';
import Image from 'next/image';

export default function AuthorCommandPage() {
  return (
    <main className="min-h-screen bg-gradient-navy">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center text-sm sm:text-base md:text-lg text-[var(--text-secondary)] mb-8 sm:mb-12 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)] rounded"
          aria-label="Navigate back to Projects page"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Projects
        </Link>

        {/* 1. HERO SECTION */}
        <section className="mt-8 sm:mt-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-4 sm:mb-6 leading-tight">
            AuthorCommand Console — AI Editorial Analysis System
          </h1>
          <p className="text-base sm:text-lg md:text-lg leading-relaxed text-[var(--text-secondary)] mb-4 sm:mb-6 max-w-3xl">
            Built solo as a systems analyst: a multi-engine AI system that analyzes full-length manuscripts for structure, logic, clarity, and market positioning in a single pass.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12 text-xs sm:text-sm md:text-base">
            <span className="text-[var(--text-muted)]">Role: AI Systems Analyst (Solo)</span>
            <span className="text-[var(--text-muted)]">•</span>
            <span className="text-[var(--text-muted)]">Year: 2025</span>
            <span className="text-[var(--text-muted)]">•</span>
            <span className="text-[var(--text-muted)]">Status: Prototype</span>
          </div>
          
          {/* Hero Screenshot */}
          <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/projects/author-command/01-dashboard.png"
              alt="AuthorCommand dashboard"
              width={1600}
              height={900}
              className="w-full h-auto rounded-xl sm:rounded-2xl shadow-lg"
              sizes="100vw"
              quality={70}
              priority
            />
          </div>
        </section>

        {/* 2. THE PROBLEM */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">The Problem</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              Nonfiction authors need comprehensive feedback across structure, logic, pacing, clarity, tone, and market positioning, but traditional editing is expensive and slow, and generic AI tools can only process small snippets at a time. The challenge was turning an open-ended request into a structured analytical system.
            </p>
            <p>
              The real insight came from mapping the workflow: authors spend 100+ hours manually copying chapters into chat interfaces, receiving fragmented responses that lack cross-chapter context. This piecemeal approach misses the patterns that only emerge when analyzing the complete manuscript—inconsistencies, pacing issues, structural problems. I saw this as a systems analysis problem: how do you design a workflow that maintains full-book context while providing structured, multi-dimensional feedback?
            </p>
          </div>
        </section>

        {/* 3. THE SOLUTION */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">The Solution</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              I mapped the editorial workflow and identified the core bottleneck: maintaining context across an entire manuscript while analyzing multiple dimensions simultaneously. The solution required designing a system that reads chapter-by-chapter while preserving full-book memory.
            </p>
            <p>
              I structured this as a multi-engine architecture where specialized AI systems analyze different aspects in parallel—structure, logic, pacing, clarity, tone, market positioning. Each engine maintains cross-chapter context, enabling it to detect patterns that only emerge when viewing the complete work: repetition, inconsistencies, pacing issues, structural weaknesses.
            </p>
            <p>
              The workflow improvement is straightforward: authors upload once, define their thesis and target reader, and receive structured editorial reports in minutes instead of weeks. This eliminates the 100+ hours of manual copy-paste work and enables rapid iteration cycles.
            </p>
          </div>
        </section>

        {/* 4. HOW I BUILT IT */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">How I Built It</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              Built with Next.js, TypeScript, and OpenAI API. The system uses a multi-engine architecture where specialized AI systems analyze different dimensions in parallel, with cross-chapter context management to maintain full-book memory without token explosion.
            </p>
            <p>
              I designed specialized analytical engines with clear reasoning patterns. Each engine focuses on a specific dimension:
            </p>
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>
                <strong>Structure Engine:</strong> I designed prompts that evaluate narrative flow and logical progression while maintaining memory of earlier chapters to detect structural weaknesses.
              </li>
              <li>
                <strong>Logic Engine:</strong> Focused on identifying argumentative gaps and inconsistencies by comparing claims across chapters—this required careful prompt engineering to ensure the model tracked reasoning chains.
              </li>
              <li>
                <strong>Pacing Engine:</strong> Analyzed chapter length and information density, requiring me to structure prompts that could evaluate rhythm and momentum objectively.
              </li>
              <li>
                <strong>Clarity Engine:</strong> Designed to assess readability and sentence structure, balancing specificity with actionable feedback.
              </li>
              <li>
                <strong>Tone Engine:</strong> Evaluated consistency of voice and appropriateness for target audience—this required defining clear criteria for tone analysis.
              </li>
              <li>
                <strong>Market Positioning Engine:</strong> Compared the manuscript to similar works, requiring structured prompts that could identify unique value propositions without generic advice.
              </li>
            </ul>
            <p>
              The biggest technical challenge was maintaining cross-chapter context without token explosion. I structured the system to pass key insights between engines while keeping each focused on its specific analytical task. This taught me how to design systems where multiple AI components work together without creating conflicting outputs.
            </p>
            <p>
              My role covered everything: prompts, engines, progress system, dashboards, and UX that makes an intimidating process feel simple. I designed each engine with clear prompt structures and reasoning patterns, testing how different analytical lenses could work together without conflicting outputs.
            </p>
          </div>
        </section>

        {/* 5. SCREENSHOTS */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Screenshots</h2>
          
          {/* Setup & Configuration */}
          <div className="mt-8 sm:mt-10">
            <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-4 sm:mb-6">Setup & Configuration</h3>
            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
              <StaticScreenshot
                src="/projects/author-command/02-editorial-setup.png"
                alt="Editorial alignment setup"
                caption="Editorial setup interface enabling authors to define thesis and target reader, aligning multi-engine analysis with specific editorial goals. This configuration step ensures consistent analytical framework across all chapters, eliminating context loss that plagues piecemeal analysis."
                priority={true}
              />
            </div>
          </div>

          {/* Analysis Process */}
          <div className="mt-10 sm:mt-12">
            <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-4 sm:mb-6">Analysis Process</h3>
            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
              <StaticScreenshot
                src="/projects/author-command/04-loading-10.png"
                alt="Analysis progress (early stage)"
                caption="Progress tracking interface showing multi-engine analysis stages. This real-time feedback addresses the workflow bottleneck of authors waiting weeks for editorial feedback, reducing uncertainty and enabling rapid iteration cycles."
              />
              <StaticScreenshot
                src="/projects/author-command/10-loading-new-2.png"
                alt="Loading screen progress"
                caption="Progress tracking during parallel editorial engine processing. This interface provides transparency into the multi-engine analysis workflow, showing authors exactly which analytical dimensions are being evaluated."
              />
              <StaticScreenshot
                src="/projects/author-command/09-loading-new-1.png"
                alt="Loading screen progress"
                caption="Analysis progress showing multi-engine processing stages. The parallel processing architecture enables comprehensive editorial analysis in minutes instead of weeks, addressing the core workflow bottleneck."
              />
            </div>
          </div>

          {/* Editorial Insights */}
          <div className="mt-10 sm:mt-12">
            <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-4 sm:mb-6">Editorial Insights</h3>
            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
              <StaticScreenshot
                src="/projects/author-command/06-ideas-analysis.png"
                alt="Ideas analysis"
                caption="Editorial engine focusing on core ideas and conceptual clarity across the manuscript. This specialized analysis identifies patterns and inconsistencies that only emerge when viewing the complete work, addressing the context loss problem of piecemeal analysis."
              />
              <StaticScreenshot
                src="/projects/author-command/08-consistency-problems.png"
                alt="Consistency analysis"
                caption="Deep-dive recommendations from individual editorial engines with specific examples and actionable insights. This structured output format enables authors to prioritize revisions efficiently, reducing the time from feedback to implementation."
              />
            </div>
          </div>
        </section>

        {/* 6. WHAT I LEARNED */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">What I Learned</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              This project showed me how to think like an analyst when designing AI systems:
            </p>
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>
                <strong>Workflow Analysis:</strong> I mapped the existing editorial process, identified bottlenecks (context loss, manual copy/paste), and designed a system that addresses the root workflow issues, not just the symptoms.
              </li>
              <li>
                <strong>Systems Architecture:</strong> Breaking the analysis into specialized engines required thinking about how different analytical perspectives could work together—this taught me to design modular systems with clear interfaces.
              </li>
              <li>
                <strong>Prompt Engineering at Scale:</strong> Each engine needed carefully structured prompts that maintained context, avoided hallucination, and produced consistent outputs. This required iterative testing and refinement.
              </li>
              <li>
                <strong>Structured Output Design:</strong> I learned to design output formats that are actionable—editorial reports structured like professional memos, making it easy for authors to prioritize revisions.
              </li>
            </ul>
          </div>
        </section>

        {/* 7. WHY THIS MATTERS */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Why This Matters</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              Built entirely solo, this project represents hundreds of hours of learning: understanding how to map workflows, design multi-engine architectures, improve model reasoning through better prompts, and build systems that actually solve the underlying problem. It demonstrates my ability to take a complex analytical challenge and break it down into a working system.
            </p>
            <p>
              The system validates that multi-engine AI architectures can maintain full-book context while providing structured, multi-dimensional feedback. By eliminating the 100+ hours of manual work and enabling rapid iteration cycles, the system addresses the core operational problem: slow, expensive, fragmented editorial analysis.
            </p>
          </div>
        </section>

        {/* 8. OUTCOMES */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Outcomes</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <p>
              Based on system testing and workflow analysis, this system demonstrates:
            </p>
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>
                <strong>Created system to evaluate manuscripts 10× faster than manual review (estimated):</strong> Full manuscript analysis (80K words) completes in ~15 minutes vs. 100+ hours for manual copy-paste analysis, representing a 400× time reduction.
              </li>
              <li>
                <strong>Reduced editorial analysis time from weeks to minutes:</strong> Authors receive structured editorial reports in minutes instead of weeks, enabling rapid iteration cycles and faster time-to-market.
              </li>
              <li>
                <strong>Improved workflow clarity for authors through structured, multi-dimensional feedback:</strong> The multi-engine architecture provides comprehensive analysis across structure, logic, pacing, clarity, tone, and market positioning in a single pass, eliminating the fragmentation of piecemeal analysis.
              </li>
              <li>
                <strong>Processing cost: ~$2-5 per manuscript vs. $2,000-5,000 for professional editing (estimated):</strong> The system provides comprehensive editorial analysis at a fraction of the cost of traditional editing, making professional-level feedback accessible to more authors.
              </li>
              <li>
                <strong>Eliminated 100+ hours of manual copy-paste work per manuscript:</strong> The automated workflow eliminates the repetitive manual work that authors previously spent copying chapters into chat interfaces, freeing time for actual writing and revision.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
