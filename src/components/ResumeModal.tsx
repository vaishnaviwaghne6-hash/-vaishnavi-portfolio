import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Printer, X } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose, onDownload }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const { personal, skills, experience, featuredProjects, interactiveProjects, education, links } =
    portfolioConfig;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#141418] p-6 sm:p-10 shadow-2xl"
          >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-zinc-200 print:hidden">
          <span className="text-xs font-medium text-zinc-500">
            Resume Preview — Verified Portfolio Profile
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-300 hover:bg-zinc-100"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#6D54D6] text-white hover:bg-[#5B42C4]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download HTML</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Sheet */}
        <div className="space-y-5 text-sm leading-relaxed">
          <header className="border-b border-zinc-200 pb-4">
            <h2 className="font-display font-bold text-2xl text-zinc-900">{personal.fullName}</h2>
            <p className="text-xs text-zinc-600 mt-1">
              {personal.professionalTitle} · {personal.location} · {links.email} ·{' '}
              {personal.availability}
            </p>
          </header>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6D54D6] mb-1.5">
              Summary
            </h3>
            <p className="text-zinc-700 text-[13px]">{personal.aboutIntro}</p>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6D54D6] mb-1.5">
              Technical Skills
            </h3>
            <div className="space-y-1 text-[13px] text-zinc-700">
              {skills.map((cat) => (
                <p key={cat.id}>
                  <strong className="text-zinc-900">{cat.title}:</strong>{' '}
                  {cat.items.map((i) => i.name).join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6D54D6] mb-1.5">
              Experience
            </h3>
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-semibold text-zinc-900 text-[13px]">
                  <span>
                    {exp.role} — {exp.company}
                  </span>
                  <span className="text-zinc-500 font-normal">{exp.period}</span>
                </div>
                <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[12.5px] text-zinc-700">
                  {exp.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6D54D6] mb-1.5">
              Projects
            </h3>
            <div className="space-y-2 text-[12.5px] text-zinc-700">
              {featuredProjects.map((p) => (
                <div key={p.id}>
                  <strong className="text-zinc-900">
                    {p.title} ({p.status}):
                  </strong>{' '}
                  {p.shortDescription}{' '}
                  <span className="text-zinc-500">[{p.technologies.join(', ')}]</span>
                </div>
              ))}
              <div>
                <strong className="text-zinc-900">Completed React Interactive Apps:</strong>{' '}
                {interactiveProjects.map((p) => p.title).join(', ')}
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6D54D6] mb-1.5">
              Education
            </h3>
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between text-[13px]">
                <span>
                  <strong className="text-zinc-900">{edu.degree}</strong> in {edu.field} ·{' '}
                  {edu.location}
                </span>
                <span className="text-zinc-600">{edu.graduationYear}</span>
              </div>
            ))}
          </section>

          {portfolioConfig.certifications.length > 0 && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6D54D6] mb-1.5">
                Certifications
              </h3>
              <ul className="space-y-1 text-[13px] text-zinc-700">
                {portfolioConfig.certifications.map((cert) => (
                  <li key={cert.id}>
                    <strong className="text-zinc-900">{cert.title}</strong> — {cert.issuer} (
                    {cert.date})
                    {cert.certificateId ? ` · ID: ${cert.certificateId}` : ''}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
