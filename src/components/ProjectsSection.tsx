import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, Github, Play, Volume2, VolumeX } from 'lucide-react';
import {
  allProjects,
  portfolioConfig,
  ProjectCategory,
  ProjectItem,
} from '../config/portfolioConfig';
import { TiltCard } from './MotionPrimitives';
import {
  EliteCareMiniPreview,
  InteractiveMiniDemo,
  PulseCheckMiniPreview,
} from './InteractiveMiniDemos';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  highlightedProjectIds?: string[];
  onClearSearchHighlight?: () => void;
}

const FILTER_OPTIONS: Array<'All' | ProjectCategory> = [
  'All',
  'Frontend',
  'Full Stack',
  'AI',
  'Healthcare',
  'Interactive Applications',
];

const PLAYGROUND_TABS = [
  { key: 'lucky-wheel', label: 'Lucky Wheel', projectId: 'lucky-wheel' },
  { key: 'pulsecheck', label: 'PulseCheck Vitals', projectId: 'pulsecheck' },
  { key: 'elitecare-ai', label: 'EliteCare AI UI', projectId: 'elitecare-ai' },
  { key: 'archery', label: 'Archery Game', projectId: 'archery-game' },
  { key: 'tic-tac-toe', label: 'Tic-Tac-Toe', projectId: 'tic-tac-toe' },
] as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  highlightedProjectIds,
  onClearSearchHighlight,
}) => {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activePlayground, setActivePlayground] =
    useState<(typeof PLAYGROUND_TABS)[number]['key']>('lucky-wheel');
  const [playgroundSound, setPlaygroundSound] = useState(false);

  const activePlaygroundMeta =
    PLAYGROUND_TABS.find((t) => t.key === activePlayground) ?? PLAYGROUND_TABS[0];
  const activePlaygroundProject = allProjects.find(
    (p) => p.id === activePlaygroundMeta.projectId
  );

  const matchesFilter = (proj: ProjectItem) => {
    const categoryPass = filter === 'All' || proj.categories.includes(filter);
    const searchPass =
      !highlightedProjectIds ||
      highlightedProjectIds.length === 0 ||
      highlightedProjectIds.includes(proj.id);
    return categoryPass && searchPass;
  };

  const visibleFeatured = portfolioConfig.featuredProjects.filter(matchesFilter);
  const visibleInteractive = portfolioConfig.interactiveProjects.filter(matchesFilter);

  return (
    <section id="projects" className="py-16 sm:py-24 border-t border-black/8 dark:border-white/10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#6D54D6] dark:text-[#B8A9FF] mb-2">
              04. Projects
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance">
              Apps I&apos;m building &amp; interactive React builds.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {highlightedProjectIds && highlightedProjectIds.length > 0 && onClearSearchHighlight && (
              <button
                type="button"
                onClick={onClearSearchHighlight}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#6D54D6] dark:border-[#B8A9FF] text-[#6D54D6] dark:text-[#B8A9FF]"
              >
                Clear Filter ({highlightedProjectIds.length})
              </button>
            )}

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(option)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-white dark:text-[#0B0B0F]'
                        : 'text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projects-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-[#6D54D6] dark:bg-[#B8A9FF]"
                      />
                    )}
                    <span className="relative z-10">{option}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Featured Systems Grid with 3D Tilt & Hover Preview */}
        {visibleFeatured.length > 0 && (
          <div className="mb-14">
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display font-semibold text-xl text-[#141418] dark:text-[#F4F3F0]">
                Featured Projects
              </h3>
              <span className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                Currently Building
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleFeatured.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard className="h-full">
                    <article className="group h-full rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] overflow-hidden flex flex-col justify-between hover:border-[#6D54D6]/55 dark:hover:border-[#B8A9FF]/55 transition-colors shadow-sm hover:shadow-xl">
                      <div>
                        <div className="relative aspect-[4/3] bg-[#16161E] overflow-hidden border-b border-black/8 dark:border-white/10">
                          {project.screenshot && !failedImages[project.id] ? (
                            <img
                              src={project.screenshot}
                              alt={project.screenshotAlt}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                              }
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#191924] to-[#101016] text-[#F4F3F0]">
                              <Code2 className="w-8 h-8 text-[#B8A9FF] mb-2" />
                              <span className="font-display font-semibold text-base">
                                {project.title}
                              </span>
                            </div>
                          )}

                          {/* Animated hover preview overlay */}
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            aria-label={`Open ${project.title} case study`}
                            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-250 flex flex-col justify-end p-5 text-left"
                          >
                            <span className="text-[11px] font-mono text-[#B8A9FF] mb-1">
                              Highlight
                            </span>
                            <span className="text-xs sm:text-sm text-[#F4F3F0] line-clamp-2 mb-2.5">
                              {project.caseStudy.keyFeatures[0]}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8A9FF]">
                              <span>Open Case Study</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        </div>

                        <div className="p-6">
                          {/* Clean unboxed metadata row */}
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525E] dark:text-[#A4A3B3] mb-2">
                            <span className="font-medium text-[#6D54D6] dark:text-[#B8A9FF]">
                              {project.status}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.categories.slice(0, 3).join(' / ')}</span>
                          </div>

                          <h4 className="font-display font-bold text-xl text-[#141418] dark:text-[#F4F3F0]">
                            {project.title}
                          </h4>
                          <p className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3] mt-0.5 mb-3">
                            {project.subtitle}
                          </p>
                          <p className="text-sm leading-relaxed text-[#454552] dark:text-[#C5C4D1] mb-4">
                            {project.shortDescription}
                          </p>

                          <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                            {project.technologies.join(' · ')}
                          </div>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-black/8 dark:border-white/10 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D54D6] dark:text-[#B8A9FF] hover:underline"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>

                        <div className="flex items-center gap-2">
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="p-2 rounded-lg border border-black/10 dark:border-white/12 hover:border-[#6D54D6]"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          ) : null}
                          {project.liveDemoUrl ? (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="p-2 rounded-lg border border-black/10 dark:border-white/12 hover:border-[#6D54D6]"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          ) : (
                            <span className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                              In Development
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Instant Live Playground — Try Interactive Builds Directly on Page */}
        {(!highlightedProjectIds || highlightedProjectIds.length === 0) && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#13131A] overflow-hidden shadow-sm"
          >
            <div className="px-5 py-4 border-b border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#F8F7F4]/60 dark:bg-[#16161F]/70">
              <div>
                <div className="text-xs font-mono text-[#6D54D6] dark:text-[#B8A9FF]">
                  Live Playground
                </div>
                <h3 className="font-display font-semibold text-base sm:text-lg text-[#141418] dark:text-[#F4F3F0]">
                  Try a build right here without leaving the page
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {(activePlayground === 'lucky-wheel' ||
                  activePlayground === 'archery' ||
                  activePlayground === 'tic-tac-toe') && (
                  <button
                    type="button"
                    onClick={() => setPlaygroundSound((s) => !s)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0] transition-colors"
                  >
                    {playgroundSound ? (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#6D54D6] dark:text-[#B8A9FF]" />
                        <span>Sound On</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>Sound Off</span>
                      </>
                    )}
                  </button>
                )}

                {activePlaygroundProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(activePlaygroundProject)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] text-[#6D54D6] dark:text-[#B8A9FF] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Switcher tabs */}
            <div className="px-5 pt-4 flex flex-wrap gap-1.5">
              {PLAYGROUND_TABS.map((tab) => {
                const isActive = activePlayground === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActivePlayground(tab.key)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-white dark:text-[#0B0B0F]'
                        : 'text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0] bg-[#F8F7F4] dark:bg-[#191922]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="playground-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-[#6D54D6] dark:bg-[#B8A9FF]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Live interactive mount */}
            <div className="p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlayground}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="p-4 sm:p-5 rounded-xl border border-black/8 dark:border-white/10 bg-[#F8F7F4]/70 dark:bg-[#16161F]"
                >
                  {activePlayground === 'pulsecheck' ? (
                    <PulseCheckMiniPreview />
                  ) : activePlayground === 'elitecare-ai' ? (
                    <EliteCareMiniPreview />
                  ) : (
                    <InteractiveMiniDemo
                      demoId={activePlayground}
                      soundEnabled={playgroundSound}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* Completed React Interactive Projects */}
        {visibleInteractive.length > 0 && (
          <div>
            <div className="flex items-baseline justify-between mb-6">
              <h3 className="font-display font-semibold text-xl text-[#141418] dark:text-[#F4F3F0]">
                Interactive React Apps
              </h3>
              <span className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                Click any card to try it live
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleInteractive.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.28) }}
                >
                  <TiltCard className="h-full">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="w-full h-full text-left p-5 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] hover:border-[#6D54D6]/55 dark:hover:border-[#B8A9FF]/55 transition-all flex flex-col justify-between gap-4 group shadow-sm hover:shadow-lg"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6B6B7A] dark:text-[#9190A3] mb-2">
                          <span className="font-mono tabular-nums">
                            {String(idx + 1).padStart(2, '0')} · {project.status}
                          </span>
                          <Play className="w-3.5 h-3.5 text-[#6D54D6] dark:text-[#B8A9FF] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                        </div>
                        <h4 className="font-display font-semibold text-base text-[#141418] dark:text-[#F4F3F0] group-hover:text-[#6D54D6] dark:group-hover:text-[#B8A9FF] transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-xs text-[#52525E] dark:text-[#A4A3B3] mt-1.5 leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-black/6 dark:border-white/8 flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#6B6B7A] dark:text-[#9190A3] truncate">
                          {project.technologies.slice(0, 2).join(' · ')}
                        </span>
                        <span className="font-medium text-[#6D54D6] dark:text-[#B8A9FF] whitespace-nowrap inline-flex items-center gap-1">
                          <span>Open Demo</span>
                          <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {visibleFeatured.length === 0 && visibleInteractive.length === 0 && (
          <div className="p-8 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] text-center text-sm text-[#52525E] dark:text-[#A4A3B3]">
            No projects match the selected filter.
          </div>
        )}
      </div>
    </section>
  );
};
