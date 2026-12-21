import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Loader2, Search, X } from 'lucide-react';
import { allProjects, ProjectItem } from '../config/portfolioConfig';

interface SmartSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectProject: (project: ProjectItem) => void;
  onApplyProjectFilter: (projectIds: string[]) => void;
}

interface SearchResult {
  summary: string;
  matchedSectionIds: string[];
  matchedProjectIds: string[];
}

const EXAMPLE_QUERIES = [
  'Show React projects.',
  'Find healthcare applications.',
  'Show projects using MongoDB.',
  'Tell me about her work experience.',
  'Show AI-powered projects.',
];

const SECTION_LABELS: Record<string, string> = {
  about: 'About Me & Interests',
  skills: 'Technical Skills',
  experience: 'AXIOM Techguru Experience',
  projects: 'Projects Showcase',
  github: 'GitHub Activity',
  education: 'Education & Certifications',
  contact: 'Contact & Availability',
};

export const SmartSearchModal: React.FC<SmartSearchModalProps> = ({
  open,
  onClose,
  onNavigateSection,
  onSelectProject,
  onApplyProjectFilter,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const runSearch = async (text: string) => {
    const clean = text.trim();
    if (clean.length < 2) return;

    setQuery(clean);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: clean }),
      });
      const data = (await res.json()) as SearchResult & { error?: string };
      if (!res.ok) {
        setError(data.error || 'Search failed. Please check AI configuration.');
        setResult(null);
      } else {
        setResult(data);
      }
    } catch {
      setError('Unable to reach AI Smart Search right now.');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const matchedProjects = result
    ? allProjects.filter((p) => result.matchedProjectIds.includes(p.id))
    : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="AI Smart Portfolio Search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-black/12 dark:border-white/14 bg-[#F8F7F4] dark:bg-[#111117] text-[#141418] dark:text-[#F4F3F0] shadow-2xl overflow-hidden"
          >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runSearch(query);
          }}
          className="px-4 py-3.5 border-b border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F] flex items-center gap-3"
        >
          <Search className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask in natural language (e.g. Find healthcare applications)..."
            aria-label="Natural language portfolio search"
            className="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-[#787887]"
          />
          <button
            type="submit"
            disabled={loading || query.trim().length < 2}
            className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F] disabled:opacity-45"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#52525E] dark:text-[#A4A3B3] hover:bg-black/5 dark:hover:bg-white/6"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-5">
          {/* Example Prompts */}
          <div>
            <div className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3] mb-2">
              Example Searches
            </div>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_QUERIES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => runSearch(example)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-black/10 dark:border-white/12 bg-white dark:bg-[#16161F] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {loading && (
            <div className="flex items-center gap-2 text-sm text-[#52525E] dark:text-[#A4A3B3]">
              <Loader2 className="w-4 h-4 animate-spin text-[#6D54D6] dark:text-[#B8A9FF]" />
              <span>Searching...</span>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-600 dark:text-red-300">
              {error}
            </div>
          )}

          {result && !loading && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-white dark:bg-[#16161F] border border-black/8 dark:border-white/10 text-sm leading-relaxed">
                {result.summary}
              </div>

              {result.matchedSectionIds.length > 0 && (
                <div>
                  <div className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3] mb-2">
                    Relevant Portfolio Sections
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.matchedSectionIds.map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onNavigateSection(id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#16161F] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF]"
                      >
                        <span>{SECTION_LABELS[id] || id}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#6D54D6] dark:text-[#B8A9FF]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedProjects.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3]">
                      Matching Projects ({matchedProjects.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onApplyProjectFilter(matchedProjects.map((p) => p.id));
                        onClose();
                      }}
                      className="text-xs font-medium text-[#6D54D6] dark:text-[#B8A9FF] hover:underline"
                    >
                      Filter Projects Grid to Results
                    </button>
                  </div>
                  <div className="space-y-2">
                    {matchedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(proj);
                        }}
                        className="w-full text-left p-3.5 rounded-xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#16161F] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors flex items-center justify-between gap-4"
                      >
                        <div>
                          <div className="font-display font-semibold text-sm">{proj.title}</div>
                          <div className="text-xs text-[#52525E] dark:text-[#A4A3B3] mt-0.5">
                            {proj.status} · {proj.technologies.slice(0, 4).join(', ')}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 shrink-0 text-[#6D54D6] dark:text-[#B8A9FF]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
