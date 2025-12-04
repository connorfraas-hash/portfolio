import Image from 'next/image';

export type Screenshot = {
  src: string;
  title: string;
  description?: string;
};

interface CaseStudyStripProps {
  screenshots: Screenshot[];
}

export default function CaseStudyStrip({ screenshots }: CaseStudyStripProps) {
  return (
    <div className="space-y-16">
      {screenshots.map((screenshot, index) => (
        <div
          key={index}
          className="flex flex-col items-center w-full"
        >
          <div className="w-full max-w-[900px] md:max-w-[1000px] lg:max-w-[1100px] group">
            <div className="relative w-full rounded-xl overflow-hidden shadow-xl shadow-black/40 hover:scale-105 transition-transform duration-300">
              <Image
                src={screenshot.src}
                alt={screenshot.title}
                width={1200}
                height={900}
                className="w-full h-auto"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 900px, 1100px"
                quality={95}
                priority={index < 2}
              />
            </div>
            {(screenshot.title || screenshot.description) && (
              <div className="mt-6 max-w-[900px] md:max-w-[1000px] lg:max-w-[1100px] w-full">
                {screenshot.title && (
                  <h3 className="text-lg font-heading font-semibold text-white mb-2">
                    {screenshot.title}
                  </h3>
                )}
                {screenshot.description && (
                  <p className="text-[rgb(200,210,230)] leading-relaxed text-sm md:text-base">
                    {screenshot.description}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
