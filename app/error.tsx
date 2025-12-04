'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-gradient-navy">
      <Navbar />
      <div className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-6 text-white">Something went wrong</h1>
          <p className="text-lg sm:text-xl text-[var(--text-secondary)] mb-8">
            An error occurred while loading this page. Please try again.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={reset}
              className="px-6 py-3 text-base font-semibold bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)]"
            >
              Try again
            </button>
            <Link
              href="/"
              className="px-6 py-3 text-base font-semibold border-2 border-[var(--border-subtle)] hover:border-[var(--border-accent)] text-white rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)]"
            >
              Go home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

