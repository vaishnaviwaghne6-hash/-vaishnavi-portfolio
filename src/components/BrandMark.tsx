import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        className="stroke-[#141418]/15 dark:stroke-[#F4F3F0]/15 fill-[#FFFFFF] dark:fill-[#16161D]"
        strokeWidth="1.25"
      />
      {/* Left V stroke */}
      <path
        d="M8.5 12L14.5 28L20.5 12"
        className="stroke-[#141418] dark:stroke-[#F4F3F0]"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Interlocking W accent stroke */}
      <path
        d="M17.5 12L21.5 28L25.5 16L29.5 28L33 12"
        className="stroke-[#6D54D6] dark:stroke-[#B8A9FF]"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
