// Production-optimized screenshot component
// Uses next/image for automatic optimization, lazy loading, and responsive sizing
import Image from 'next/image';

interface StaticScreenshotProps {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
}

export default function StaticScreenshot({ src, alt, caption, priority = false }: StaticScreenshotProps) {
  return (
    <div className="w-full">
      <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
        {/* 
          Image optimization:
          - Fixed dimensions (1600x900) prevent layout shift
          - quality={70} balances file size vs visual quality
          - sizes attribute ensures responsive loading
          - priority flag set on hero images for faster LCP
        */}
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={900}
          className="w-full h-auto rounded-xl sm:rounded-2xl shadow-lg"
          sizes="(min-width: 1024px) 480px, 100vw"
          quality={70}
          priority={priority}
        />
      </div>
      {caption && (
        <p className="mt-4 text-sm sm:text-base md:text-lg text-[var(--text-secondary)] text-center max-w-3xl mx-auto leading-relaxed px-4">
          {caption}
        </p>
      )}
    </div>
  );
}

