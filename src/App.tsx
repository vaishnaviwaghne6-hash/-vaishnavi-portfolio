/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { allProjects, portfolioConfig, ProjectItem } from './config/portfolioConfig';
import { triggerResumeDownload } from './utils/resumeGenerator';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { InteractiveBackground } from './components/InteractiveBackground';
import { BackToTopButton } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndSkillsSection } from './components/AboutAndSkillsSection';
import { ExperienceSection, EducationSection } from './components/ExperienceAndEducationSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubSection } from './components/GitHubSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { RecruiterModeView } from './components/RecruiterModeView';
import { DeveloperTerminal } from './components/DeveloperTerminal';
import { ResumeModal } from './components/ResumeModal';
import { SmartSearchModal } from './components/SmartSearchModal';
import { AskVaishnaviAI } from './components/AskVaishnaviAI';
import { BrandMark } from './components/BrandMark';
import { TechMarquee } from './components/TechMarquee';

const OBSERVED_SECTIONS = ['about', 'skills', 'experience', 'projects', 'contact'];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('vw-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [activeSection, setActiveSection] = useState<string>('');
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() => {
    if (typeof window !== 'undefined') {
      const id = new URLSearchParams(window.location.search).get('project');
      if (id) {
        return allProjects.find((p) => p.id === id) ?? null;
      }
    }
    return null;
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [searchProjectFilter, setSearchProjectFilter] = useState<string[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (selectedProject) {
        url.searchParams.set('project', selectedProject.id);
      } else {
        url.searchParams.delete('project');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history restrictions
    }
  }, [selectedProject]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('vw-theme', theme);
  }, [theme]);

  // Deterministic active section navigation tracker
  useEffect(() => {
    if (recruiterMode) {
      setActiveSection('');
      return;
    }

    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollTop < 180) {
        setActiveSection('');
        return;
      }

      if (scrollTop + viewportHeight >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const threshold = Math.min(220, viewportHeight * 0.32);
      let current = '';

      for (const id of OBSERVED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold && rect.bottom > 100) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActive();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [recruiterMode]);

  // Global keyboard shortcuts: Cmd/Ctrl+K for Smart Search, Ctrl+` for Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateToSection = (sectionId: string) => {
    if (recruiterMode) {
      setRecruiterMode(false);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F8F7F4] text-[#141418] dark:bg-[#0B0B0F] dark:text-[#F4F3F0] transition-colors duration-200">
        <LoadingScreen />
        <ScrollProgressBar />
        <InteractiveBackground theme={theme} />
        <CustomCursor />

        <div className="relative z-10">
          <Navbar
            activeSection={activeSection}
            onNavigate={navigateToSection}
            onHireMeClick={() => navigateToSection('contact')}
          />

          {recruiterMode ? (
            <RecruiterModeView
              onExit={() => setRecruiterMode(false)}
              onDownloadResume={triggerResumeDownload}
              onPreviewResume={() => setResumeOpen(true)}
              onJumpToContact={() => navigateToSection('contact')}
            />
          ) : (
            <main>
              <HeroSection
                theme={theme}
                onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                onExploreWork={() => navigateToSection('projects')}
                onDownloadResume={triggerResumeDownload}
                onContactMe={() => navigateToSection('contact')}
                onOpenSearch={() => setSearchOpen(true)}
                onOpenRecruiterMode={() => {
                  setRecruiterMode(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenTerminal={() => setTerminalOpen(true)}
              />

              <TechMarquee />

              <AboutAndSkillsSection
                onSelectProject={(proj) => setSelectedProject(proj)}
                onFilterProjectsByIds={(ids) => {
                  setSearchProjectFilter(ids);
                  navigateToSection('projects');
                }}
              />

              <ExperienceSection />

              <ProjectsSection
                onSelectProject={(proj) => setSelectedProject(proj)}
                highlightedProjectIds={searchProjectFilter}
                onClearSearchHighlight={() => setSearchProjectFilter([])}
              />

              <GitHubSection />

              <EducationSection />

              <ContactSection />
            </main>
          )}

          {/* Animated Footer */}
          <motion.footer
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-black/8 dark:border-white/10 py-10"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-[#6B6B7A] dark:text-[#9190A3]">
              <div className="flex items-center gap-3">
                <BrandMark className="w-6 h-6 shrink-0" />
                <span>
                  © {new Date().getFullYear()} {portfolioConfig.personal.fullName}. Built with
                  React, TypeScript &amp; Express.
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="hover:text-[#141418] dark:hover:text-[#F4F3F0] transition-colors"
                >
                  View Resume
                </button>
                <button
                  type="button"
                  onClick={() => setRecruiterMode((r) => !r)}
                  className="hover:text-[#141418] dark:hover:text-[#F4F3F0] transition-colors"
                >
                  {recruiterMode ? 'Standard View' : 'Recruiter Mode'}
                </button>
                <button
                  type="button"
                  onClick={() => setTerminalOpen(true)}
                  className="hover:text-[#141418] dark:hover:text-[#F4F3F0] transition-colors"
                >
                  Terminal
                </button>
                <button
                  type="button"
                  onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                  className="hover:text-[#141418] dark:hover:text-[#F4F3F0] transition-colors"
                >
                  {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
                </button>
              </div>
            </div>
          </motion.footer>
        </div>

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <SmartSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigateSection={navigateToSection}
          onSelectProject={(proj) => setSelectedProject(proj)}
          onApplyProjectFilter={(ids) => {
            setSearchProjectFilter(ids);
            navigateToSection('projects');
          }}
        />

        <DeveloperTerminal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onDownloadResume={triggerResumeDownload}
          onOpenRecruiterMode={() => setRecruiterMode(true)}
          onNavigate={navigateToSection}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onDownload={triggerResumeDownload}
        />

        <BackToTopButton />
        <AskVaishnaviAI />
      </div>
    </MotionConfig>
  );
}
