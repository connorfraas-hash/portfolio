'use client';

import { useEffect } from 'react';

export default function GlobalError({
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
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f] px-6">
          <div className="text-center max-w-md">
            <h1 className="text-4xl font-bold mb-4 text-white">Something went wrong</h1>
            <p className="text-lg text-[#a1a1aa] mb-8">
              An unexpected error occurred. Please refresh the page.
            </p>
            <button
              onClick={reset}
              className="px-6 py-3 text-base font-semibold bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white rounded-lg transition-all duration-200"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}

