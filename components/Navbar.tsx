// Updated by AI: Standardized colors

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-page-dark)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)]">
      <nav className="max-w-[1120px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="text-lg sm:text-xl font-heading font-bold tracking-tight text-white hover:opacity-80 transition-opacity"
          >
            Connor Fraas
          </Link>

          {/* Nav Links */}
          <div className="flex items-center space-x-4 sm:space-x-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)] rounded px-2 py-1 ${
                isActive('/') && pathname !== '/projects' && pathname !== '/about'
                  ? 'text-white'
                  : 'text-[var(--text-muted)] hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/projects"
              className={`text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)] rounded px-2 py-1 ${
                isActive('/projects')
                  ? 'text-white'
                  : 'text-[var(--text-muted)] hover:text-white'
              }`}
            >
              Projects
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg-page-dark)] rounded px-2 py-1 ${
                isActive('/about')
                  ? 'text-white'
                  : 'text-[var(--text-muted)] hover:text-white'
              }`}
            >
              About
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
