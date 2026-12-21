import React from 'react';

const MARQUEE_ITEMS = [
  'React.js',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'MongoDB',
  'MySQL',
  'REST APIs',
  'React Native',
  'AI-Powered Interfaces',
];

export const TechMarquee: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper border-y border-black/8 dark:border-white/10 bg-white/60 dark:bg-[#101016]/70 overflow-hidden py-3.5 select-none [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
    >
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 px-4">
            {MARQUEE_ITEMS.map((item) => (
              <div
                key={`${dup}-${item}`}
                className="flex items-center gap-8 whitespace-nowrap text-xs sm:text-sm font-medium tracking-wide text-[#52525E] dark:text-[#A4A3B3]"
              >
                <span className="hover:text-[#6D54D6] dark:hover:text-[#B8A9FF] transition-colors">
                  {item}
                </span>
                <span className="text-[#6D54D6]/50 dark:text-[#B8A9FF]/50">·</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
