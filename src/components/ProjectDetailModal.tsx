import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Github,
  Layers,
  Share2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ProjectItem } from '../config/portfolioConfig';
import {
  EliteCareMiniPreview,
  InteractiveMiniDemo,
  PulseCheckMiniPreview,
} from './InteractiveMiniDemos';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [previewTab, setPreviewTab] = useState<'image' | 'interactive'>('image');
  const [copiedLink, setCopiedLink] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    setActiveLayerIdx(0);
    setPreviewTab('image');
    setCopiedLink(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const hasFeaturedPreview = project?.id === 'pulsecheck' || project?.id === 'elitecare-ai';
  const activeLayer = project?.architectureFlow?.[activeLayerIdx];

  const handleShareLink = async () => {
    if (!project) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('project', project.id);
      await navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-black/12 dark:border-white/14 bg-[#F8F7F4] dark:bg-[#111117] text-[#141418] dark:text-[#F4F3F0] p-6 sm:p-8 shadow-2xl"
          >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525E] dark:text-[#A4A3B3] mb-2">
              <span className="font-medium text-[#6D54D6] dark:text-[#B8A9FF]">
                {project.status}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.categories.join(' / ')}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display font-bold text-2xl sm:text-3xl tracking-tight"
            >
              {project.title}
            </h2>
            <p className="text-sm text-[#52525E] dark:text-[#A4A3B3] mt-1">
              {project.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShareLink}
              aria-label="Copy shareable link to this project"
              className="inline-flex items-center gap-1.5 px-3 h-10 rounded-xl border border-black/10 dark:border-white/12 text-xs font-medium hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#6D54D6] dark:text-[#B8A9FF]" />
                  <span className="hidden sm:inline">Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project detail view"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-black/10 dark:border-white/12 hover:bg-black/5 dark:hover:bg-white/6 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Visual Screenshot, Switchable Featured Live Preview, or Interactive Demo */}
        <div className="my-6 space-y-3">
          {hasFeaturedPreview && (
            <div className="inline-flex p-1 rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#16161F] gap-1">
              <button
                type="button"
                onClick={() => setPreviewTab('image')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  previewTab === 'image'
                    ? 'bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]'
                    : 'text-[#52525E] dark:text-[#A4A3B3]'
                }`}
              >
                Design Preview
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('interactive')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  previewTab === 'interactive'
                    ? 'bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]'
                    : 'text-[#52525E] dark:text-[#A4A3B3]'
                }`}
              >
                Try Live UI Preview
              </button>
            </div>
          )}

          {hasFeaturedPreview && previewTab === 'interactive' ? (
            <div className="p-5 sm:p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-[#ECEAE4]/60 dark:bg-[#16161F]">
              {project.id === 'pulsecheck' ? <PulseCheckMiniPreview /> : <EliteCareMiniPreview />}
            </div>
          ) : project.screenshot ? (
            <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#14141A]">
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[380px] object-cover"
              />
            </div>
          ) : project.interactiveDemoId ? (
            <div className="p-5 sm:p-6 rounded-2xl border border-black/10 dark:border-white/10 bg-[#ECEAE4]/60 dark:bg-[#16161F]">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/8 dark:border-white/10">
                <span className="text-xs font-medium text-[#6D54D6] dark:text-[#B8A9FF]">
                  Live Demo
                </span>
                <button
                  type="button"
                  onClick={() => setSoundEnabled((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] rounded-lg border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0]"
                >
                  {soundEnabled ? (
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
              </div>
              <InteractiveMiniDemo demoId={project.interactiveDemoId} soundEnabled={soundEnabled} />
            </div>
          ) : null}
        </div>

        {/* Links & Technologies */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
          <div className="text-xs sm:text-sm text-[#3E3E48] dark:text-[#C5C4D1]">
            <span className="font-medium text-[#141418] dark:text-[#F4F3F0]">Stack: </span>
            {project.technologies.join(' · ')}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-black/12 dark:border-white/14 hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-black/8 dark:border-white/10 text-[#6B6B7A] dark:text-[#9190A3]">
                <Github className="w-3.5 h-3.5" />
                <span>Private repo</span>
              </span>
            )}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-black/8 dark:border-white/10 text-[#6B6B7A] dark:text-[#9190A3]">
                <Layers className="w-3.5 h-3.5" />
                <span>
                  {project.interactiveDemoId ? 'Try it live above' : 'Not hosted yet'}
                </span>
              </span>
            )}
          </div>
        </div>

        {/* Interactive System Architecture Flow (Featured Projects) */}
        {project.architectureFlow && project.architectureFlow.length > 0 && (
          <div className="mt-6 p-5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="font-display font-semibold text-base">How It Connects</h3>
              <span className="text-[11px] text-[#6B6B7A] dark:text-[#9190A3]">
                Click any layer to inspect
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              {project.architectureFlow.map((node, idx) => {
                const isActive = idx === activeLayerIdx;
                return (
                  <React.Fragment key={node.layer}>
                    <button
                      type="button"
                      onClick={() => setActiveLayerIdx(idx)}
                      onMouseEnter={() => setActiveLayerIdx(idx)}
                      className={`flex-1 text-left p-3 rounded-xl border transition-all ${
                        isActive
                          ? 'border-[#6D54D6] dark:border-[#B8A9FF] bg-[#6D54D6]/10 dark:bg-[#B8A9FF]/14'
                          : 'border-black/8 dark:border-white/10 bg-[#F8F7F4] dark:bg-[#191922] hover:border-[#6D54D6]/40 dark:hover:border-[#B8A9FF]/40'
                      }`}
                    >
                      <div className="text-[11px] font-mono text-[#6D54D6] dark:text-[#B8A9FF]">
                        0{idx + 1} · {node.layer}
                      </div>
                      <div className="text-xs font-semibold text-[#141418] dark:text-[#F4F3F0] mt-0.5 truncate">
                        {node.tech}
                      </div>
                    </button>
                    {idx < project.architectureFlow!.length - 1 && (
                      <ArrowRight className="hidden sm:block w-4 h-4 shrink-0 text-[#6B6B7A] dark:text-[#9190A3]" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {activeLayer && (
              <motion.div
                key={activeLayer.layer}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="mt-3 pt-3 border-t border-black/8 dark:border-white/10 text-xs sm:text-sm text-[#454552] dark:text-[#C5C4D1]"
              >
                <strong className="text-[#141418] dark:text-[#F4F3F0]">
                  {activeLayer.layer}:
                </strong>{' '}
                {activeLayer.detail}
              </motion.div>
            )}
          </div>
        )}

        {/* Case Study Sections */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
          <div className="p-5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F]">
            <h3 className="font-display font-semibold text-base mb-2">Problem</h3>
            <p className="text-[#454552] dark:text-[#C5C4D1]">
              {project.caseStudy.problemStatement}
            </p>
          </div>

          <div className="p-5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F]">
            <h3 className="font-display font-semibold text-base mb-2">What I Built</h3>
            <p className="text-[#454552] dark:text-[#C5C4D1]">
              {project.caseStudy.proposedSolution}
            </p>
          </div>

          <div className="p-5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F]">
            <h3 className="font-display font-semibold text-base mb-2.5">Key Features</h3>
            <ul className="space-y-1.5 text-[#454552] dark:text-[#C5C4D1] list-disc pl-4">
              {project.caseStudy.keyFeatures.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F]">
            <h3 className="font-display font-semibold text-base mb-2.5">My Role</h3>
            <ul className="space-y-1.5 text-[#454552] dark:text-[#C5C4D1] list-disc pl-4">
              {project.caseStudy.myContribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F]">
            <h3 className="font-display font-semibold text-base mb-2.5">Challenges</h3>
            <ul className="space-y-1.5 text-[#454552] dark:text-[#C5C4D1] list-disc pl-4">
              {project.caseStudy.developmentChallenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F]">
            <h3 className="font-display font-semibold text-base mb-2.5">What I Learned</h3>
            <ul className="space-y-1.5 text-[#454552] dark:text-[#C5C4D1] list-disc pl-4">
              {project.caseStudy.learningOutcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
