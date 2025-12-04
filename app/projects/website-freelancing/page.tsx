// Updated by AI: Restructured with 7 Laws of Intuitive Leadership as first project, reordered remaining projects

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import StaticScreenshot from '@/components/projects/StaticScreenshot';
import Image from 'next/image';

export default function WebsiteFreelancingPage() {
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
            7 Laws of Intuitive Leadership — Turning a Book Into a Digital Product System
          </h1>
          <div className="flex flex-wrap gap-3 sm:gap-4 mb-8 sm:mb-12 text-xs sm:text-sm md:text-base">
            <span className="text-sm md:text-base text-[var(--text-muted)]">Role: Product Strategy • Information Architecture • System Design</span>
            <span className="text-sm md:text-base text-[var(--text-muted)]">•</span>
            <span className="text-sm md:text-base text-[var(--text-muted)]">Year: 2025</span>
            <span className="text-sm md:text-base text-[var(--text-muted)]">•</span>
            <span className="text-sm md:text-base text-[var(--text-muted)]">Status: In production — launching with book release</span>
          </div>

          {/* Hero Screenshot - SCREENSHOT_1: Replace this path with your hero image */}
          <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/projects/website-freelancing/7laws-hero.png"
              alt="7 Laws of Intuitive Leadership hero"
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
              This project began with a 350-page leadership book that had no digital presence, no structured learning system, and no scalable way to help readers internalize the ideas.
            </p>
            <p>
              The intellectual value was high, but the system around it was nonexistent:
            </p>
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside ml-4">
              <li>No content hierarchy</li>
              <li>No method for exploring the 7 laws interactively</li>
              <li>No digital funnel for subscribers or clients</li>
              <li>No way to transform the material into a product</li>
            </ul>
            <p>
              The challenge: Transform a static manuscript into a modern, structured, revenue-capable digital product.
            </p>
          </div>
        </section>

        {/* 3. MY APPROACH */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">My Approach: Turning Narrative Into Systems</h2>
          
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-8">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">1. Content Analysis & System Extraction</h3>
              <p>
                I decomposed the manuscript into core structures:
              </p>
              <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside ml-4">
                <li>Laws</li>
                <li>Sub-concepts</li>
                <li>Decision frameworks</li>
                <li>Leadership mental models</li>
              </ul>
              <p className="mt-4">
                This allowed me to create a clean information architecture suitable for digital use.
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">2. Designing a System, Not a Website</h3>
              <p>
                Books are linear. Digital products require layers.
              </p>
              <p className="mt-4">
                I built:
              </p>
              <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside ml-4">
                <li>A navigable site index for all 7 laws</li>
                <li>A repeatable page layout for each law</li>
                <li>A trust-based author module (credibility anchor)</li>
                <li>A brand system that communicates clarity + executive authority</li>
              </ul>
              <p className="mt-4">
                The result behaves more like a learning system than a marketing page.
              </p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">3. Monetization & Productization</h3>
              <p>
                The site establishes a foundation for future scalability:
              </p>
              <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside ml-4">
                <li>Newsletter → funnel → engagement</li>
                <li>Executive development offerings</li>
                <li>Potential AI-driven leadership assessments</li>
                <li>Structured entry points for courses, tools, and workshops</li>
              </ul>
              <p className="mt-4">
                This is product thinking — not brochure design.
              </p>
            </div>
          </div>
        </section>

        {/* 4. SCREENSHOTS */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Screenshots</h2>
          
          {/* Screenshot Grid - 4 equal-width responsive slots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {/* SCREENSHOT_1: Full site architecture / navigation - Replace path with your image */}
            <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/projects/website-freelancing/7laws-screenshot-1.png"
                alt="Full site architecture and navigation"
                width={1600}
                height={900}
                className="w-full h-auto rounded-xl sm:rounded-2xl shadow-lg"
                sizes="(min-width: 1024px) 480px, 100vw"
                quality={70}
              />
            </div>
            
            {/* SCREENSHOT_2: Single-law experience - Replace path with your image */}
            <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/projects/website-freelancing/7laws-screenshot-2.png"
                alt="Single-law experience (e.g., The Inner Compass)"
                width={1600}
                height={900}
                className="w-full h-auto rounded-xl sm:rounded-2xl shadow-lg"
                sizes="(min-width: 1024px) 480px, 100vw"
                quality={70}
              />
            </div>
            
            {/* SCREENSHOT_3: Author credibility system - Replace path with your image */}
            <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/projects/website-freelancing/7laws-screenshot-3.png"
                alt="Author credibility system"
                width={1600}
                height={900}
                className="w-full h-auto rounded-xl sm:rounded-2xl shadow-lg"
                sizes="(min-width: 1024px) 480px, 100vw"
                quality={70}
              />
            </div>
            
            {/* SCREENSHOT_4: Transformation from book → digital product - Replace path with your image */}
            <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/projects/website-freelancing/7laws-screenshot-4.png"
                alt="Transformation from book to digital product"
                width={1600}
                height={900}
                className="w-full h-auto rounded-xl sm:rounded-2xl shadow-lg"
                sizes="(min-width: 1024px) 480px, 100vw"
                quality={70}
              />
            </div>
          </div>
        </section>

        {/* 5. OUTCOME & BUSINESS IMPACT */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Outcome & Business Impact</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>Transformed a narrative book into a structured, scalable product ecosystem</li>
              <li>Established a digital foundation ready for AI-based leadership tools</li>
              <li>Created a subscriber acquisition engine</li>
              <li>Developed a UX optimized for professional clarity and comprehension</li>
            </ul>
            <p className="mt-6">
              This project demonstrates:
            </p>
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>Analytical decomposition of complex material</li>
              <li>Product-level thinking</li>
              <li>System architecture reasoning</li>
              <li>Ability to turn ideas into operational digital assets</li>
            </ul>
          </div>
        </section>

        {/* 6. WHAT THIS SHOWS ABOUT MY ANALYST SKILLSET */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">What This Shows About My Analyst Skillset</h2>
          <div className="max-w-3xl text-[var(--text-secondary)] text-base md:text-lg leading-relaxed space-y-4">
            <ul className="mt-4 space-y-2 text-base md:text-lg text-[var(--text-secondary)] list-disc list-inside">
              <li>I can extract structure from ambiguity</li>
              <li>I can design systems that scale into AI products</li>
              <li>I understand information architecture at a high level</li>
              <li>I approach sites like products, not pages</li>
              <li>I build with clarity, reasoning, and long-term extensibility</li>
            </ul>
          </div>
        </section>

        {/* 7. PROJECT: CF PRO SALES DIRECT (Second Project) */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Project: Business Landing Page (CF Pro Sales Direct)</h2>
          
          <div className="space-y-6 text-base md:text-lg leading-relaxed text-[var(--text-secondary)] max-w-3xl mb-8">
            <div>
              <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-3 sm:mb-4">The Problem</h3>
              <p>
                The client had no online presence and needed a simple way for customers to understand their offer and book quickly.
              </p>
            </div>
            <div>
              <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-3 sm:mb-4">My Approach</h3>
              <p>
                I stripped out all non-essential elements, built a single-page structure around clarity, and used clean, direct phrasing to drive action.
              </p>
            </div>
            <div>
              <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-3 sm:mb-4">Result</h3>
              <p>
                A fast, simple landing page optimized for one purpose: lead capture and clear communication.
              </p>
            </div>
          </div>

            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
            <StaticScreenshot
              src="/projects/website-freelancing/project-a-hero.png"
              alt="Direct-response landing page hero"
            />
            <StaticScreenshot
              src="/projects/website-freelancing/project-a-services.png"
              alt="Service overview section"
            />
          </div>
        </section>

        {/* 8. PROJECT: BLUE HAIR DIGITAL (Third Project) */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white mb-6 sm:mb-8 mt-8 sm:mt-10">Project: Small Business Website (Blue Hair Digital)</h2>
          
          <div className="space-y-6 text-base md:text-lg leading-relaxed text-[var(--text-secondary)] max-w-3xl mb-8">
            <div>
              <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-3 sm:mb-4">The Problem</h3>
              <p>
                The brand had a mission but no visual identity or web presence.
              </p>
            </div>
            <div>
              <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-3 sm:mb-4">My Approach</h3>
              <p>
                I created a layout that felt modern, calm, and trustworthy. Focused on hierarchy, readability, and making the message obvious without overwhelming the user.
              </p>
            </div>
            <div>
              <h3 className="text-xl sm:text-xl md:text-2xl font-semibold text-white mb-3 sm:mb-4">Result</h3>
              <p>
                A minimal, professional site communicating the brand cleanly.
              </p>
            </div>
          </div>

            <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2">
            <StaticScreenshot
              src="/projects/website-freelancing/project-b-hero.png"
              alt="Digital services studio hero"
            />
            <StaticScreenshot
              src="/projects/website-freelancing/project-b-offer-grid.png"
              alt="Offer grid section"
            />
            <StaticScreenshot
              src="/projects/website-freelancing/project-b-about.png"
              alt="About/story section"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
