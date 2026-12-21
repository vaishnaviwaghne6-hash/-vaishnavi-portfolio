import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Atom,
  Braces,
  Briefcase,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Server,
  Sun,
  Terminal,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { MagneticWrapper } from './MotionPrimitives';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onExploreWork: () => void;
  onDownloadResume: () => void;
  onContactMe: () => void;
  onOpenSearch: () => void;
  onOpenRecruiterMode: () => void;
  onOpenTerminal: () => void;
}

const COMPACT_STACK = [
  { name: 'React', icon: Atom, note: 'Healthcare dashboards & 9 interactive builds' },
  { name: 'TypeScript', icon: Braces, note: 'Type-safe frontend components & forms' },
  { name: 'Node.js', icon: Server, note: 'Express REST APIs & JWT auth routes' },
  { name: 'MongoDB', icon: Database, note: 'Document storage for full-stack apps' },
];

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const FLOATING_ORBIT_ICONS = [
  { label: 'React', short: 'React', icon: Atom, pos: '-top-3 -left-6', delay: 0 },
  { label: 'JavaScript', short: 'JS', icon: Braces, pos: 'top-6 -right-8', delay: 0.4 },
  { label: 'TypeScript', short: 'TS', icon: Braces, pos: 'top-1/2 -translate-y-1/2 -left-10', delay: 0.8 },
  { label: 'Node.js', short: 'Node', icon: Server, pos: 'bottom-2 -right-8', delay: 1.2 },
  { label: 'MongoDB', short: 'Mongo', icon: Database, pos: '-bottom-3 -left-4', delay: 1.6 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  theme,
  onToggleTheme,
  onExploreWork,
  onDownloadResume,
  onContactMe,
  onOpenSearch,
  onOpenRecruiterMode,
  onOpenTerminal,
}) => {
  const titles = portfolioConfig.personal.animatedTitles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(titles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [hoveredStack, setHoveredStack] = useState<string | null>(null);
  const [greeting] = useState<string>(() => getTimeGreeting());

  // Subtle 3D portrait parallax state (desktop fine pointer only)
  const portraitRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const [parallaxEnabled, setParallaxEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setParallaxEnabled(fine && !reduced);
  }, []);

  // Smooth typing animation for professional titles
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedChars(titles[0].length);
      return;
    }

    const currentTitle = titles[titleIndex];

    if (!isDeleting && typedChars === currentTitle.length) {
      const pause = window.setTimeout(() => setIsDeleting(true), 1700);
      return () => window.clearTimeout(pause);
    }

    if (isDeleting && typedChars === 0) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const speed = isDeleting ? 34 : 62;
    const timer = window.setTimeout(() => {
      setTypedChars((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => window.clearTimeout(timer);
  }, [titles, titleIndex, typedChars, isDeleting]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!parallaxEnabled || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
      tx: Number((px * 8).toFixed(2)),
      ty: Number((py * 8).toFixed(2)),
    });
  };

  const resetPortraitParallax = () => {
    if (!parallaxEnabled) return;
    setParallax({ rx: 0, ry: 0, tx: 0, ty: 0 });
  };

  const { githubUrl, linkedinUrl, email } = portfolioConfig.links;
  const typedText = titles[titleIndex].slice(0, typedChars);

  const nameLetters = Array.from('Vaishnavi Waghne.');

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20">
      {/* Subtle animated grid background with soft edge fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 animated-subtle-grid [mask-image:radial-gradient(ellipse_78%_70%_at_50%_40%,#000_40%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              {/* Quiet metadata & small green availability indicator */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#52525E] dark:text-[#A4A3B3] mb-6"
              >
                <span className="inline-flex items-center gap-2 font-medium text-[#141418] dark:text-[#F4F3F0]">
                  <span className="relative flex w-2 h-2 shrink-0" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-65" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>Open to Opportunities</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{portfolioConfig.personal.location}</span>
                <span aria-hidden="true">·</span>
                <span>B.Tech CSE {portfolioConfig.personal.graduationYear}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#6D54D6] dark:text-[#B8A9FF] font-medium">{greeting}</span>
              </motion.div>

              {/* Letter-by-letter reveal for name */}
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.09] tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance mb-4">
                <span>Hello, I&apos;m </span>
                <span className="inline-block">
                  {nameLetters.map((char, idx) => (
                    <motion.span
                      key={`${char}-${idx}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.08 + idx * 0.025,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
                </span>
              </h1>

              {/* Smooth Typing Animation for Professional Title (replaces "Role focus:") */}
              <div
                aria-live="polite"
                className="h-8 mb-5 flex items-center text-lg sm:text-xl font-display font-semibold text-[#6D54D6] dark:text-[#B8A9FF]"
              >
                <span>{typedText}</span>
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block w-[2px] h-5 bg-[#6D54D6] dark:bg-[#B8A9FF] animate-pulse"
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg leading-relaxed text-[#454552] dark:text-[#C5C4D1] max-w-2xl mb-7"
              >
                {portfolioConfig.personal.heroSubheadline}
              </motion.p>

              {/* Strictly 3 Primary CTA Buttons with Magnetic Hover */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3 mb-7"
              >
                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onExploreWork}
                    className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-[#6D54D6] text-white hover:bg-[#5B42C4] dark:bg-[#B8A9FF] dark:text-[#0B0B0F] dark:hover:bg-[#CFC4FF] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6D54D6] dark:focus-visible:ring-[#B8A9FF]"
                  >
                    <span>Explore My Work</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </MagneticWrapper>

                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onDownloadResume}
                    className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-xl border border-black/12 dark:border-white/14 bg-white dark:bg-[#14141A] text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6]/60 dark:hover:border-[#B8A9FF]/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF] transition-transform duration-200 group-hover:translate-y-0.5" />
                    <span>Download Resume</span>
                  </button>
                </MagneticWrapper>

                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onContactMe}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-xl border border-black/12 dark:border-white/14 bg-transparent text-[#141418] dark:text-[#F4F3F0] hover:bg-black/5 dark:hover:bg-white/6 hover:border-[#6D54D6]/50 dark:hover:border-[#B8A9FF]/50 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Contact Me</span>
                  </button>
                </MagneticWrapper>
              </motion.div>

              {/* Compact Technology Stack Preview with Interactive Usage Notes */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7"
              >
                <span className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3]">
                  Core Stack
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  {COMPACT_STACK.map((item) => {
                    const Icon = item.icon;
                    const isHovered = hoveredStack === item.name;
                    return (
                      <div
                        key={item.name}
                        onMouseEnter={() => setHoveredStack(item.name)}
                        onMouseLeave={() => setHoveredStack(null)}
                        className="relative group"
                      >
                        <button
                          type="button"
                          onFocus={() => setHoveredStack(item.name)}
                          onBlur={() => setHoveredStack(null)}
                          onClick={() => setHoveredStack(isHovered ? null : item.name)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#3E3E48] dark:text-[#D5D4E0] hover:text-[#6D54D6] dark:hover:text-[#B8A9FF] transition-colors focus-visible:outline-none"
                        >
                          <Icon className="w-3.5 h-3.5 text-[#6D54D6] dark:text-[#B8A9FF] transition-transform duration-200 group-hover:scale-110" />
                          <span>{item.name}</span>
                        </button>

                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              initial={{ opacity: 0, y: 4, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 4, scale: 0.96 }}
                              transition={{ duration: 0.14 }}
                              className="pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-30 whitespace-nowrap px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/14 bg-[#141418] dark:bg-[#F4F3F0] text-[#F4F3F0] dark:text-[#141418] text-[11px] font-medium shadow-lg"
                            >
                              {item.note}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Social Links & Current Internship Anchor */}
            <div className="pt-5 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-[#52525E] dark:text-[#A4A3B3]">
                Full Stack Intern at{' '}
                <span className="font-medium text-[#141418] dark:text-[#F4F3F0]">
                  {portfolioConfig.personal.currentInternship}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {githubUrl ? (
                  <MagneticWrapper strength={0.3}>
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </MagneticWrapper>
                ) : (
                  <MagneticWrapper strength={0.3}>
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' })
                      }
                      title="Open Live GitHub Activity"
                      aria-label="GitHub Integration Section"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 dark:border-white/12 text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </button>
                  </MagneticWrapper>
                )}

                {linkedinUrl ? (
                  <MagneticWrapper strength={0.3}>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </MagneticWrapper>
                ) : (
                  <MagneticWrapper strength={0.3}>
                    <button
                      type="button"
                      onClick={onContactMe}
                      title="Connect via Contact Form"
                      aria-label="LinkedIn and social contact"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 dark:border-white/12 text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                    </button>
                  </MagneticWrapper>
                )}

                <MagneticWrapper strength={0.3}>
                  <a
                    href={`mailto:${email}`}
                    aria-label="Send email to Vaishnavi Waghne"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </MagneticWrapper>
              </div>
            </div>
          </div>

          {/* Right Column: Compact 3D Parallax Portrait with Animated Glowing Border & Non-Overlapping Floating Tech Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="w-full max-w-[330px] flex flex-col items-center">
              <div
                ref={portraitRef}
                onMouseMove={handlePortraitMove}
                onMouseLeave={resetPortraitParallax}
                onClick={() => setRippleKey((k) => k + 1)}
                className="relative w-[228px] h-[228px] sm:w-[258px] sm:h-[258px] my-3 cursor-pointer select-none"
              >
                {/* Slow subtle dashed SVG orbital halo */}
                <svg
                  viewBox="0 0 280 280"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] portrait-orbit-halo opacity-45 dark:opacity-55"
                >
                  <circle
                    cx="140"
                    cy="140"
                    r="134"
                    fill="none"
                    className="stroke-[#6D54D6]/35 dark:stroke-[#B8A9FF]/35"
                    strokeWidth="1"
                    strokeDasharray="6 10"
                  />
                </svg>

                {/* Interactive pulse ripple when portrait is clicked/tapped */}
                <AnimatePresence>
                  {rippleKey > 0 && (
                    <motion.span
                      key={rippleKey}
                      aria-hidden="true"
                      initial={{ opacity: 0.55, scale: 0.94 }}
                      animate={{ opacity: 0, scale: 1.24 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#6D54D6] dark:border-[#B8A9FF]"
                    />
                  )}
                </AnimatePresence>

                {/* Floating tech icons positioned strictly around the circular portrait */}
                {FLOATING_ORBIT_ICONS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.label}
                      aria-hidden="true"
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 3.6,
                        delay: item.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className={`hidden sm:flex absolute ${item.pos} z-20 items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-black/10 dark:border-white/14 bg-white/95 dark:bg-[#15151E]/95 backdrop-blur-md shadow-md text-[11px] font-medium text-[#141418] dark:text-[#F4F3F0]`}
                    >
                      <Icon className="w-3.5 h-3.5 text-[#6D54D6] dark:text-[#B8A9FF]" />
                      <span>{item.short}</span>
                    </motion.div>
                  );
                })}

                {/* 3D Parallax Card */}
                <motion.div
                  animate={{
                    rotateX: parallax.rx,
                    rotateY: parallax.ry,
                    x: parallax.tx,
                    y: parallax.ty,
                  }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                  style={{ transformStyle: 'preserve-3d', perspective: 900 }}
                  className="relative w-full h-full rounded-full p-[2.5px] overflow-hidden shadow-2xl"
                >
                  {/* Animated subtle lavender glowing border */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-[-35%] portrait-glow-ring"
                  />

                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#181820] border border-black/10 dark:border-white/10">
                    {!imgError ? (
                      <img
                        src={portfolioConfig.personal.profilePhotoUrl}
                        alt={portfolioConfig.personal.profilePhotoAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-center scale-[1.03] transition-transform duration-500 hover:scale-[1.06]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#1B1B24] to-[#111116] text-[#F4F3F0]">
                        <span className="font-display text-4xl font-bold tracking-tight text-[#B8A9FF] mb-1">
                          VW
                        </span>
                        <span className="text-xs text-[#A4A3B3]">
                          Vaishnavi Waghne
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              <div className="mt-7 text-center">
                <div className="text-sm font-display font-semibold text-[#141418] dark:text-[#F4F3F0]">
                  {portfolioConfig.personal.fullName}
                </div>
                <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mt-0.5">
                  Frontend &amp; Full Stack Developer
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Interactive Workspace Toolbar Below Hero Split */}
        <div className="mt-10 p-3 sm:p-4 rounded-2xl border border-black/8 dark:border-white/10 bg-white/90 dark:bg-[#13131A]/90 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2.5 px-3.5 py-2 text-sm rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23] text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6]/50 dark:hover:border-[#B8A9FF]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF]" />
              <span>AI Smart Search</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[11px] font-mono rounded bg-black/5 dark:bg-white/8 text-[#52525E] dark:text-[#A4A3B3]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenRecruiterMode}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23] text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6]/50 dark:hover:border-[#B8A9FF]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Briefcase className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF]" />
              <span>Recruiter Mode</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23] text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6]/50 dark:hover:border-[#B8A9FF]/50 transition-colors whitespace-nowrap shrink-0"
            >
              <Terminal className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF]" />
              <span>Developer Terminal</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23] text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6]/50 dark:hover:border-[#B8A9FF]/50 transition-colors whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-[#B8A9FF]" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#6D54D6]" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
