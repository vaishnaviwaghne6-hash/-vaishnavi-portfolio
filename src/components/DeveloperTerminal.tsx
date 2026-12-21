import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

interface DeveloperTerminalProps {
  open: boolean;
  onClose: () => void;
  onDownloadResume: () => void;
  onOpenRecruiterMode: () => void;
  onNavigate: (sectionId: string) => void;
}

interface LogEntry {
  id: string;
  command?: string;
  lines: string[];
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'resume',
  'contact',
  'recruiter',
  'clear',
];

export const DeveloperTerminal: React.FC<DeveloperTerminalProps> = ({
  open,
  onClose,
  onDownloadResume,
  onOpenRecruiterMode,
  onNavigate,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'init',
      lines: [
        'Vaishnavi Anil Waghne — Portfolio CLI',
        'Type "help" to list commands or click a shortcut below.',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }

    let output: string[] = [];

    switch (cmd) {
      case 'help':
        output = [
          'Available commands:',
          '  about       - Professional summary, location, and interests',
          '  skills      - Categorized technical stack & currently learning',
          '  projects    - Featured platforms & 9 React interactive builds',
          '  experience  - AXIOM Techguru internship details',
          '  education   - B.Tech Computer Science Engineering (2027)',
          '  resume      - Download formatted resume file',
          '  contact     - Email, links & jump to contact form',
          '  recruiter   - Switch to Recruiter Mode brief',
          '  clear       - Clear terminal output',
        ];
        break;
      case 'about':
        output = [
          `Name: ${portfolioConfig.personal.fullName}`,
          `Title: ${portfolioConfig.personal.professionalTitle}`,
          `Location: ${portfolioConfig.personal.location}`,
          `Availability: ${portfolioConfig.personal.availability}`,
          '',
          portfolioConfig.personal.aboutIntro,
          '',
          `Interests: ${portfolioConfig.personal.personalInterests.map((i) => i.name).join(', ')}`,
        ];
        break;
      case 'skills':
        output = portfolioConfig.skills.map(
          (cat) => `${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
        );
        break;
      case 'projects':
        output = [
          'Featured Systems (In Development):',
          ...portfolioConfig.featuredProjects.map(
            (p) => `  - ${p.title} (${p.subtitle}) [${p.technologies.slice(0, 4).join(', ')}]`
          ),
          '',
          'React Interactive Projects (Completed):',
          `  ${portfolioConfig.interactiveProjects.map((p) => p.title).join(', ')}`,
        ];
        break;
      case 'experience':
        output = portfolioConfig.experience.flatMap((exp) => [
          `${exp.role} @ ${exp.company} (${exp.period})`,
          ...exp.responsibilities.map((r) => `  • ${r}`),
        ]);
        break;
      case 'education':
        output = portfolioConfig.education.map(
          (edu) => `${edu.degree} in ${edu.field} — ${edu.graduationYear} (${edu.location})`
        );
        break;
      case 'resume':
        onDownloadResume();
        output = [`Triggered resume download (${portfolioConfig.links.resumeFilename}).`];
        break;
      case 'contact':
        onClose();
        onNavigate('contact');
        output = [`Email: ${portfolioConfig.links.email}`];
        break;
      case 'recruiter':
        onClose();
        onOpenRecruiterMode();
        output = ['Switched to Recruiter Mode.'];
        break;
      default:
        output = [`Unknown command: "${cmd}". Type "help" for available commands.`];
    }

    setLogs((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, command: cmd, lines: output },
    ]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      if (history[nextIdx]) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = historyIdx - 1;
      if (nextIdx < 0) {
        setHistoryIdx(-1);
        setInput('');
      } else if (history[nextIdx]) {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Developer Terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl border border-white/14 bg-[#0D0D12] text-[#F4F3F0] shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
          >
        <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-[#14141C]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#B8A9FF]">
            <TerminalIcon className="w-4 h-4" />
            <span>vw-portfolio-terminal</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="p-1.5 rounded-lg text-[#A4A3B3] hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Clickable quick command hints */}
        <div className="px-4 py-2 border-b border-white/8 bg-[#111118] flex flex-wrap gap-1.5">
          {AVAILABLE_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="px-2 py-0.5 text-[11px] font-mono rounded bg-white/6 text-[#C5C4D1] hover:bg-[#B8A9FF]/20 hover:text-[#B8A9FF] transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Output */}
        <div
          ref={scrollRef}
          onClick={() => inputRef.current?.focus()}
          className="p-4 font-mono text-xs sm:text-[13px] leading-relaxed overflow-y-auto flex-1 space-y-3 min-h-[260px]"
        >
          {logs.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="text-[#B8A9FF]">
                  <span className="text-[#6B6B7A]">vaishnavi@portfolio:~$ </span>
                  {entry.command}
                </div>
              )}
              {entry.lines.map((line, i) => (
                <div key={i} className="text-[#D9D8E3] whitespace-pre-wrap">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeCommand(input);
          }}
          className="px-4 py-3 border-t border-white/10 bg-[#111118] flex items-center gap-2 font-mono text-xs sm:text-[13px]"
        >
          <span className="text-[#B8A9FF] shrink-0">vaishnavi@portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. help, skills, projects)"
            aria-label="Terminal command input"
            className="flex-1 bg-transparent text-[#F4F3F0] placeholder:text-[#6B6B7A] focus:outline-none"
          />
        </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
