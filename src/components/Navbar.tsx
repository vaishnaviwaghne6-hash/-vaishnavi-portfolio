import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { portfolioConfig } from '../config/portfolioConfig';
import { MagneticWrapper } from './MotionPrimitives';

interface NavbarProps {
  activeSection?: string;
  onNavigate: (sectionId: string) => void;
  onHireMeClick: () => void;
}

const navLinks = [
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Experience', target: 'experience' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection = '',
  onNavigate,
  onHireMeClick,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/8 dark:border-white/10 bg-[#F8F7F4]/90 dark:bg-[#0B0B0F]/90 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D54D6] dark:focus-visible:ring-[#B8A9FF] rounded-lg"
        >
          <motion.div whileHover={{ scale: 1.06 }} transition={{ duration: 0.16 }}>
            <BrandMark className="w-8 h-8 shrink-0" />
          </motion.div>
          <span className="font-display font-semibold text-base tracking-tight text-[#141418] dark:text-[#F4F3F0]">
            {portfolioConfig.personal.displayName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links with active scroll indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525E] dark:text-[#A4A3B3]"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D54D6] dark:focus-visible:ring-[#B8A9FF] rounded ${
                  isActive
                    ? 'text-[#141418] dark:text-[#F4F3F0]'
                    : 'hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#6D54D6] dark:bg-[#B8A9FF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <MagneticWrapper strength={0.2}>
              <button
                type="button"
                onClick={onHireMeClick}
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-[#6D54D6] text-white hover:bg-[#5B42C4] dark:bg-[#B8A9FF] dark:text-[#0B0B0F] dark:hover:bg-[#CFC4FF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6D54D6] dark:focus-visible:ring-[#B8A9FF]"
              >
                Let&apos;s Connect
              </button>
            </MagneticWrapper>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-black/8 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#0B0B0F] px-4 py-4 space-y-1"
          >
            {navLinks.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-lg transition-colors ${
                  activeSection === item.target
                    ? 'text-[#6D54D6] dark:text-[#B8A9FF] bg-[#6D54D6]/8 dark:bg-[#B8A9FF]/10'
                    : 'text-[#141418] dark:text-[#F4F3F0] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onHireMeClick();
                }}
                className="w-full py-3 px-4 text-sm font-medium rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]"
              >
                Let&apos;s Connect
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
