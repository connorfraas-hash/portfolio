'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export type Screenshot = {
  src: string;
  title: string;
  description?: string;
  // Legacy support for old format
  id?: string;
  alt?: string;
};

interface ScreenshotGalleryProps {
  title?: string;
  intro?: string;
  screenshots: Screenshot[];
}

export default function ScreenshotGallery({ title, intro, screenshots }: ScreenshotGalleryProps) {
  const [selectedScreenshot, setSelectedScreenshot] = useState<Screenshot | null>(null);

  // Normalize screenshot data for consistent handling
  const normalizeScreenshot = (screenshot: Screenshot) => ({
    src: screenshot.src,
    title: screenshot.title,
    description: screenshot.description,
    alt: screenshot.alt || screenshot.title,
  });

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedScreenshot(null);
      }
    };

    if (selectedScreenshot) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedScreenshot]);

  const openModal = (screenshot: Screenshot) => {
    setSelectedScreenshot(screenshot);
  };

  const closeModal = () => {
    setSelectedScreenshot(null);
  };

  return (
    <>
      {/* Optional Title and Intro */}
      {(title || intro) && (
        <div className="mb-8">
          {title && <h3 className="text-2xl font-heading font-bold text-white mb-3">{title}</h3>}
          {intro && <p className="text-[rgb(200,210,230)] leading-relaxed">{intro}</p>}
        </div>
      )}

      {/* Gallery Grid: 1 column mobile, 2 columns desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {screenshots.map((screenshot, index) => {
          const normalized = normalizeScreenshot(screenshot);
          return (
            <button
              key={screenshot.id || index}
              onClick={() => openModal(normalized)}
              className="group relative rounded-xl bg-[#141B31]/60 border border-[#141B31] overflow-hidden shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#E6C567] focus:ring-offset-2 focus:ring-offset-[#0A0F1E]"
            >
              {/* Image Container with 4:3 aspect ratio */}
              <div className="relative aspect-[4/3] w-full bg-[#0A0F1E]">
                <Image
                  src={normalized.src}
                  alt={normalized.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {/* Card Footer */}
              <div className="p-4 bg-[#141B31]/95">
                <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-[#E6C567] transition-colors">
                  {normalized.title}
                </h3>
                {normalized.description && (
                  <p className="text-xs text-[rgb(200,210,230)] leading-relaxed">{normalized.description}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Modal/Lightbox */}
      {selectedScreenshot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] bg-[#141B31] rounded-xl border border-[#141B31] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-[#0A0F1E]/80 hover:bg-[#0A0F1E] text-[rgb(200,210,230)] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#E6C567]"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Image Container */}
            <div className="relative w-full aspect-[4/3] max-h-[70vh] bg-[#0A0F1E]">
              <Image
                src={selectedScreenshot.src}
                alt={selectedScreenshot.title}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>

            {/* Caption */}
            <div className="p-6 border-t border-[#141B31]">
              <h3 className="text-xl font-heading font-semibold text-white mb-2">
                {selectedScreenshot.title}
              </h3>
              {selectedScreenshot.description && (
                <p className="text-sm text-[rgb(200,210,230)] leading-relaxed">
                  {selectedScreenshot.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
