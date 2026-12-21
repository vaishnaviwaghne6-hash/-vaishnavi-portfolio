import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Atom,
  BookOpen,
  Braces,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Maximize2,
  Music,
  Palette,
  Send,
  Server,
  Smartphone,
  Sparkles,
  TerminalSquare,
  X,
} from 'lucide-react';
import { allProjects, portfolioConfig, ProjectItem } from '../config/portfolioConfig';
import { TiltCard } from './MotionPrimitives';

const SKILL_TOOLTIPS: Record<string, string> = {
  HTML5: 'Clean semantic markup and accessible page structure',
  CSS3: 'Responsive grids, layouts, and smooth transitions',
  JavaScript: 'Interactive DOM logic and async workflows',
  TypeScript: 'Typed React and Node code that catches bugs early',
  'React.js': 'Reusable components, hooks, and dashboard UIs',
  'React Native': 'Building and testing cross-platform mobile screens',
  Bootstrap: 'Quick responsive grids and UI layouts',
  'Tailwind CSS': 'Utility styling and dark/light themes',
  'Material UI': 'Clean components for forms and data tables',
  'Redux Toolkit': 'Managing shared client state cleanly',
  'Node.js': 'Running backend APIs with JavaScript',
  'Express.js': 'REST routing, middleware, and server endpoints',
  'REST APIs': 'Connecting frontend views to backend JSON APIs',
  'JWT Authentication': 'Token-based login and protected routes',
  MySQL: 'Relational tables and SQL queries',
  MongoDB: 'Flexible document storage for full-stack apps',
  Git: 'Branches, commits, and keeping code history clean',
  GitHub: 'Hosting repos and collaborating on code',
  'VS Code': 'My main code editor',
  Postman: 'Testing REST endpoints and checking API responses',
  Vercel: 'Deploying frontend builds and live previews',
  Expo: 'Testing React Native apps on mobile devices',
  Angular: 'Learning component-based enterprise frontend patterns',
  'MEAN Stack': 'Putting MongoDB, Express, Angular, and Node together',
  'Advanced AI Integration': 'Building practical features powered by Gemini and LLMs',
};

function getSkillIcon(iconKey: string) {
  const cls = 'w-4 h-4 shrink-0 text-[#6D54D6] dark:text-[#B8A9FF] transition-transform duration-200 group-hover:scale-110';
  switch (iconKey) {
    case 'html':
    case 'css':
      return <FileCode2 className={cls} />;
    case 'javascript':
    case 'typescript':
      return <Braces className={cls} />;
    case 'react':
    case 'angular':
      return <Atom className={cls} />;
    case 'mobile':
    case 'expo':
      return <Smartphone className={cls} />;
    case 'bootstrap':
    case 'tailwind':
    case 'mui':
      return <Palette className={cls} />;
    case 'redux':
    case 'mean':
      return <Layers className={cls} />;
    case 'node':
    case 'express':
      return <Server className={cls} />;
    case 'api':
      return <Globe className={cls} />;
    case 'auth':
      return <Lock className={cls} />;
    case 'mysql':
    case 'mongodb':
      return <Database className={cls} />;
    case 'git':
    case 'github':
      return <GitBranch className={cls} />;
    case 'vscode':
      return <TerminalSquare className={cls} />;
    case 'postman':
      return <Send className={cls} />;
    case 'vercel':
      return <Cloud className={cls} />;
    case 'ai':
      return <Sparkles className={cls} />;
    default:
      return <Code2 className={cls} />;
  }
}

function getInterestIcon(name: string) {
  const cls = 'w-4 h-4 shrink-0 text-[#6D54D6] dark:text-[#B8A9FF]';
  switch (name.toLowerCase()) {
    case 'technology':
      return <Cpu className={cls} />;
    case 'programming':
      return <Code2 className={cls} />;
    case 'dancing':
      return <Music className={cls} />;
    case 'creativity':
      return <Palette className={cls} />;
    default:
      return <BookOpen className={cls} />;
  }
}

interface AboutAndSkillsSectionProps {
  onSelectProject?: (project: ProjectItem) => void;
  onFilterProjectsByIds?: (projectIds: string[]) => void;
}

function getSkillMatches(skillName: string) {
  const key = skillName.toLowerCase();
  const normalizedTokens: Record<string, string[]> = {
    'react.js': ['react.js'],
    'tailwind css': ['tailwind'],
    bootstrap: ['bootstrap'],
    css3: ['css3'],
    javascript: ['javascript'],
    typescript: ['typescript'],
    'node.js': ['node.js'],
    'express.js': ['express.js'],
    'rest apis': ['rest api', 'express.js'],
    'jwt authentication': ['jwt'],
    mysql: ['mysql'],
    mongodb: ['mongodb'],
    'redux toolkit': ['state management'],
    'advanced ai integration': ['ai integration', 'ai'],
  };
  const needles = normalizedTokens[key] ?? [key];

  const projects = allProjects.filter((proj) => {
    const stackText = [...proj.technologies, ...proj.categories].join(' ').toLowerCase();
    return needles.some((n) => stackText.includes(n));
  });

  const expNotes = portfolioConfig.experience.flatMap((exp) =>
    exp.responsibilities.filter((r) => {
      const lower = r.toLowerCase();
      if (key === 'react.js') return lower.includes('react.js');
      if (key === 'react native') return lower.includes('react native');
      if (key === 'rest apis' || key === 'express.js' || key === 'node.js') {
        return lower.includes('rest api') || lower.includes('backend');
      }
      if (key === 'mysql') return lower.includes('mysql');
      if (key === 'mongodb') return lower.includes('mongodb');
      if (key === 'advanced ai integration') return lower.includes('ai-powered');
      return lower.includes(key);
    })
  );

  return { projects, expNotes };
}

function formatNagpurTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

export const AboutAndSkillsSection: React.FC<AboutAndSkillsSectionProps> = ({
  onSelectProject,
  onFilterProjectsByIds,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [rhythmPlaying, setRhythmPlaying] = useState<boolean>(false);
  const [nagpurTime, setNagpurTime] = useState<string>(() => formatNagpurTime());
  const [workspaceLightboxOpen, setWorkspaceLightboxOpen] = useState<boolean>(false);
  const [activePillar, setActivePillar] = useState<string>('Focus');

  const mindsetPillars: Record<string, string> = {
    Focus: 'Designing distraction-free React interfaces where every screen feels clear and purposeful.',
    Consistency: 'Shipping step by step — from 9 completed interactive React apps to full-stack platforms.',
    Growth: 'Expanding from frontend UIs into Node.js APIs, MySQL, MongoDB, Angular, and AI integration.',
    Discipline: 'Writing typed TypeScript, validating inputs cleanly, and testing APIs carefully with Postman.',
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNagpurTime(formatNagpurTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!workspaceLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWorkspaceLightboxOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [workspaceLightboxOpen]);

  const skillMatches = useMemo(
    () => (selectedSkill ? getSkillMatches(selectedSkill) : null),
    [selectedSkill]
  );

  const visibleCategories =
    activeCategory === 'all'
      ? portfolioConfig.skills
      : portfolioConfig.skills.filter((c) => c.id === activeCategory);

  return (
    <>
      {/* About Me Editorial Bento Section */}
      <section id="about" className="py-16 sm:py-24 border-t border-black/8 dark:border-white/10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-2xl"
          >
            <p className="text-xs font-medium tracking-wide text-[#6D54D6] dark:text-[#B8A9FF] mb-2">
              01. About
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance">
              A bit about me and what I like building.
            </h2>
          </motion.div>

          <div className="space-y-6">
            {/* Row 1: Developer Workspace Showcase + Background Intro */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 flex flex-col gap-3"
              >
                <TiltCard className="flex-1">
                  <div className="relative h-full w-full rounded-2xl p-[2px] overflow-hidden shadow-xl">
                    {/* Animated subtle lavender conic border glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[-40%] portrait-glow-ring opacity-75"
                    />

                    <button
                      type="button"
                      onClick={() => setWorkspaceLightboxOpen(true)}
                      aria-label="View developer workspace photo larger"
                      className="group relative w-full h-full min-h-[240px] aspect-[3/2] rounded-[14px] overflow-hidden bg-[#0F0F16] block text-left"
                    >
                      {/* Gentle Ken Burns ambient motion */}
                      <motion.img
                        src={portfolioConfig.personal.workspacePhotoUrl}
                        alt={portfolioConfig.personal.workspacePhotoAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        animate={{
                          scale: [1.01, 1.045, 1.01],
                          x: [0, -5, 0],
                        }}
                        transition={{
                          duration: 14,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="w-full h-full object-cover object-center will-change-transform"
                      />

                      {/* Subtle lavender diagonal light sweep on hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#B8A9FF]/22 to-transparent -translate-x-full group-hover:translate-x-[340%] transition-transform duration-1000 ease-out"
                      />

                      {/* Top-right floating expand chip */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/15 bg-black/55 backdrop-blur-md text-[11px] font-medium text-[#F4F3F0] opacity-80 group-hover:opacity-100 group-hover:border-[#B8A9FF]/60 group-hover:scale-105 transition-all duration-300"
                      >
                        <Maximize2 className="w-3 h-3 text-[#B8A9FF]" />
                        <span>Expand</span>
                      </span>

                      {/* Subtle gradient scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent"
                      />
                    </button>
                  </div>
                </TiltCard>

                {/* Interactive Mindset Pillars Strip matching the workspace artwork */}
                <div className="p-3.5 sm:p-4 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]">
                  <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                    {Object.keys(mindsetPillars).map((pillar) => {
                      const isActive = activePillar === pillar;
                      return (
                        <button
                          key={pillar}
                          type="button"
                          onClick={() => setActivePillar(pillar)}
                          onMouseEnter={() => setActivePillar(pillar)}
                          className={`relative px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                            isActive
                              ? 'text-white dark:text-[#0B0B0F]'
                              : 'text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="mindset-pillar-pill"
                              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                              className="absolute inset-0 rounded-lg bg-[#6D54D6] dark:bg-[#B8A9FF]"
                            />
                          )}
                          <span className="relative z-10">{pillar}</span>
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activePillar}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="text-xs sm:text-[13px] text-[#454552] dark:text-[#C5C4D1] leading-relaxed"
                    >
                      {mindsetPillars[activePillar]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* Primary Introduction Bento Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.44, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] flex flex-col justify-between gap-6"
              >
                <div>
                  <h3 className="font-display font-semibold text-lg text-[#141418] dark:text-[#F4F3F0] mb-3">
                    Background
                  </h3>
                  <p className="text-sm sm:text-[15.5px] leading-[1.7] text-[#3E3E48] dark:text-[#C5C4D1]">
                    {portfolioConfig.personal.aboutIntro}
                  </p>
                </div>

                <div className="pt-5 border-t border-black/8 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mb-1">Based In</div>
                    <div className="text-sm font-medium text-[#141418] dark:text-[#F4F3F0]">
                      Nagpur, India
                    </div>
                    {nagpurTime && (
                      <div className="text-[11px] font-mono tabular-nums text-[#6D54D6] dark:text-[#B8A9FF] mt-0.5">
                        {nagpurTime} IST
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mb-1">Education</div>
                    <div className="text-sm font-medium text-[#141418] dark:text-[#F4F3F0]">
                      B.Tech CSE · {portfolioConfig.personal.graduationYear}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mb-1">Status</div>
                    <div className="text-sm font-medium text-[#6D54D6] dark:text-[#B8A9FF]">
                      Open to Opportunities
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Row 2: Career Focus & Interests */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]"
              >
                <h3 className="font-display font-semibold text-base text-[#141418] dark:text-[#F4F3F0] mb-3">
                  What I Focus On
                </h3>
                <ul className="space-y-2.5 text-sm text-[#454552] dark:text-[#C5C4D1]">
                  {portfolioConfig.personal.careerInterests.map((interest, idx) => (
                    <li
                      key={interest}
                      className="flex items-center justify-between py-1.5 border-b last:border-b-0 border-black/6 dark:border-white/8"
                    >
                      <span>{interest}</span>
                      <span className="font-mono text-xs tabular-nums text-[#6D54D6] dark:text-[#B8A9FF]">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] flex-1"
              >
                <h3 className="font-display font-semibold text-base text-[#141418] dark:text-[#F4F3F0] mb-3">
                  Interests
                </h3>
                <div className="space-y-3">
                  {portfolioConfig.personal.personalInterests.map((item) => {
                    const isDancing = item.name.toLowerCase() === 'dancing';
                    return (
                      <div key={item.name} className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5">{getInterestIcon(item.name)}</div>
                          <div>
                            <div className="text-sm font-medium text-[#141418] dark:text-[#F4F3F0]">
                              {item.name}
                            </div>
                            <div className="text-xs text-[#52525E] dark:text-[#A4A3B3]">
                              {item.detail}
                            </div>
                          </div>
                        </div>
                        {isDancing && (
                          <button
                            type="button"
                            onClick={() => setRhythmPlaying((r) => !r)}
                            aria-label={rhythmPlaying ? 'Pause rhythm bars' : 'Play rhythm bars'}
                            title={rhythmPlaying ? 'Pause rhythm' : 'Tap for rhythm'}
                            className="shrink-0 mt-0.5 inline-flex items-end gap-[2.5px] h-6 px-2 py-1 rounded-lg border border-black/8 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#191922] hover:border-[#6D54D6]/50 dark:hover:border-[#B8A9FF]/50 transition-colors"
                          >
                            {[0.55, 0.95, 0.7, 1, 0.6].map((h, barIdx) => (
                              <motion.span
                                key={barIdx}
                                animate={
                                  rhythmPlaying
                                    ? { scaleY: [0.35, h, 0.45, 0.9, 0.35] }
                                    : { scaleY: 0.35 + barIdx * 0.1 }
                                }
                                transition={
                                  rhythmPlaying
                                    ? {
                                        duration: 0.85 + barIdx * 0.12,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                      }
                                    : { duration: 0.2 }
                                }
                                style={{ originY: 1 }}
                                className="w-[2.5px] h-3.5 rounded-full bg-[#6D54D6] dark:bg-[#B8A9FF]"
                              />
                            ))}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Lightbox */}
      <AnimatePresence>
        {workspaceLightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Developer workspace photo preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setWorkspaceLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl p-[2px] overflow-hidden shadow-[0_0_60px_rgba(184,169,255,0.22)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[-40%] portrait-glow-ring opacity-85"
              />
              <div className="relative rounded-[14px] overflow-hidden bg-[#0B0B0F]">
                <button
                  type="button"
                  onClick={() => setWorkspaceLightboxOpen(false)}
                  aria-label="Close photo preview"
                  className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/70 text-white border border-white/20 hover:bg-black hover:scale-105 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
                <img
                  src={portfolioConfig.personal.workspacePhotoUrl}
                  alt={portfolioConfig.personal.workspacePhotoAlt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[85vh] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Technical Skills Section */}
      <section id="skills" className="py-16 sm:py-24 border-t border-black/8 dark:border-white/10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
          >
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#6D54D6] dark:text-[#B8A9FF] mb-2">
                02. Skills
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance">
                Languages, frameworks, and tools I work with.
              </h2>
            </div>

            {/* Functional Interactive Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter skill categories"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === 'all'
                    ? 'text-white dark:text-[#0B0B0F]'
                    : 'text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                }`}
              >
                {activeCategory === 'all' && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#6D54D6] dark:bg-[#B8A9FF]"
                  />
                )}
                <span className="relative z-10">All</span>
              </button>
              {portfolioConfig.skills.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-white dark:text-[#0B0B0F]'
                        : 'text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#6D54D6] dark:bg-[#B8A9FF]"
                      />
                    )}
                    <span className="relative z-10">
                      {cat.id === 'learning' ? 'Learning' : cat.title.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`p-6 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] ${
                  category.id === 'frontend' && activeCategory === 'all' ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5 pb-4 border-b border-black/8 dark:border-white/10">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-[#141418] dark:text-[#F4F3F0]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[#52525E] dark:text-[#A4A3B3] mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-[#6B6B7A] dark:text-[#9190A3]">
                    {category.items.length} technologies
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {category.items.map((skill, sIdx) => {
                    const isSelected = selectedSkill === skill.name;
                    const showTooltip = hoveredSkill === skill.name;
                    const tooltipText = SKILL_TOOLTIPS[skill.name];

                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.25, delay: Math.min(sIdx * 0.025, 0.25) }}
                        className="relative"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                          onFocus={() => setHoveredSkill(skill.name)}
                          onBlur={() => setHoveredSkill(null)}
                          className={`group w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all duration-150 ${
                            isSelected
                              ? 'border-[#6D54D6] dark:border-[#B8A9FF] bg-[#6D54D6]/10 dark:bg-[#B8A9FF]/14 text-[#141418] dark:text-[#F4F3F0]'
                              : 'border-black/8 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#191922] text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6]/45 dark:hover:border-[#B8A9FF]/45 hover:-translate-y-0.5'
                          }`}
                        >
                          {getSkillIcon(skill.iconKey)}
                          <span className="text-xs sm:text-sm font-medium truncate">
                            {skill.name}
                          </span>
                        </button>

                        {/* Interactive Tooltip */}
                        <AnimatePresence>
                          {showTooltip && tooltipText && (
                            <motion.div
                              role="tooltip"
                              initial={{ opacity: 0, y: 4, scale: 0.96 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 4, scale: 0.96 }}
                              transition={{ duration: 0.14 }}
                              className="pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-30 w-52 px-3 py-2 rounded-xl border border-black/10 dark:border-white/14 bg-[#141418] dark:bg-[#F4F3F0] text-[#F4F3F0] dark:text-[#141418] text-[11px] leading-snug shadow-lg text-center"
                            >
                              {tooltipText}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Clickable Skill-to-Project & Experience Explorer */}
          <AnimatePresence>
            {selectedSkill && skillMatches && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 p-5 sm:p-6 rounded-2xl border border-[#6D54D6]/35 dark:border-[#B8A9FF]/35 bg-white dark:bg-[#13131A]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/8 dark:border-white/10">
                  <div>
                    <div className="text-xs font-mono text-[#6D54D6] dark:text-[#B8A9FF]">
                      Where I used {selectedSkill}
                    </div>
                    <p className="text-xs sm:text-sm text-[#52525E] dark:text-[#A4A3B3] mt-0.5">
                      {SKILL_TOOLTIPS[selectedSkill] || `Projects and work involving ${selectedSkill}.`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {skillMatches.projects.length > 0 && onFilterProjectsByIds && (
                      <button
                        type="button"
                        onClick={() =>
                          onFilterProjectsByIds(skillMatches.projects.map((p) => p.id))
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]"
                      >
                        <span>Show in Projects ({skillMatches.projects.length})</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedSkill(null)}
                      aria-label="Close skill details"
                      className="p-1.5 rounded-lg border border-black/10 dark:border-white/12 text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3] mb-2">
                      Matching Projects ({skillMatches.projects.length})
                    </div>
                    {skillMatches.projects.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {skillMatches.projects.map((proj) => (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => onSelectProject?.(proj)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#191922] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors"
                          >
                            <span>{proj.title}</span>
                            <ArrowUpRight className="w-3 h-3 text-[#6D54D6] dark:text-[#B8A9FF]" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#52525E] dark:text-[#A4A3B3]">
                        Used in daily workflow or currently learning for upcoming builds.
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3] mb-2">
                      Internship Context (AXIOM Techguru)
                    </div>
                    {skillMatches.expNotes.length > 0 ? (
                      <ul className="space-y-1 text-xs text-[#3E3E48] dark:text-[#C5C4D1]">
                        {skillMatches.expNotes.map((note) => (
                          <li key={note} className="flex items-start gap-2">
                            <Briefcase className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#6D54D6] dark:text-[#B8A9FF]" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-[#52525E] dark:text-[#A4A3B3]">
                        Applied across personal builds and frontend/backend practice.
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};
