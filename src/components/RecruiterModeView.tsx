import React from 'react';
import { ArrowLeft, Download, FileText, Mail, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

interface RecruiterModeViewProps {
  onExit: () => void;
  onDownloadResume: () => void;
  onPreviewResume: () => void;
  onJumpToContact: () => void;
}

export const RecruiterModeView: React.FC<RecruiterModeViewProps> = ({
  onExit,
  onDownloadResume,
  onPreviewResume,
  onJumpToContact,
}) => {
  const { personal, skills, experience, featuredProjects, interactiveProjects, education, links } =
    portfolioConfig;

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Banner */}
        <div className="p-6 sm:p-8 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#13131A]">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/8 dark:border-white/10">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#6D54D6] dark:text-[#B8A9FF] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>

            <span className="text-xs font-medium text-[#6D54D6] dark:text-[#B8A9FF]">
              Quick Summary · {personal.availability}
            </span>
          </div>

          <div className="pt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display font-bold text-3xl tracking-tight text-[#141418] dark:text-[#F4F3F0]">
                {personal.fullName}
              </h1>
              <p className="text-base text-[#52525E] dark:text-[#A4A3B3] mt-1">
                {personal.professionalTitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-[#52525E] dark:text-[#A4A3B3]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {personal.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  {links.email}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </button>
              <button
                type="button"
                onClick={onPreviewResume}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-xl border border-black/12 dark:border-white/14"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Print / Preview</span>
              </button>
              <button
                type="button"
                onClick={onJumpToContact}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-xl border border-black/12 dark:border-white/14"
              >
                <span>Get in Touch</span>
              </button>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[#3E3E48] dark:text-[#C5C4D1]">
            {personal.aboutIntro}
          </p>
        </div>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 p-6 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#13131A]">
            <h2 className="font-display font-semibold text-lg mb-4">Internship Experience</h2>
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <strong className="text-sm text-[#141418] dark:text-[#F4F3F0]">
                    {exp.role} · {exp.company}
                  </strong>
                  <span className="text-xs text-[#6B6B7A] dark:text-[#9190A3]">{exp.period}</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#454552] dark:text-[#C5C4D1] list-disc pl-4">
                  {exp.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:col-span-5 p-6 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#13131A] flex flex-col justify-between gap-6">
            <div>
              <h2 className="font-display font-semibold text-lg mb-4">Education</h2>
              {education.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="text-sm font-semibold">
                    {edu.degree} — {edu.field}
                  </div>
                  <div className="text-xs text-[#6D54D6] dark:text-[#B8A9FF]">
                    {edu.graduationYear}
                  </div>
                  <div className="text-xs text-[#52525E] dark:text-[#A4A3B3]">{edu.location}</div>
                </div>
              ))}

              {portfolioConfig.certifications.length > 0 && (
                <div className="mt-5 pt-4 border-t border-black/8 dark:border-white/10">
                  <h3 className="text-xs font-semibold text-[#6B6B7A] dark:text-[#9190A3] mb-2">
                    Certifications
                  </h3>
                  <ul className="space-y-1.5 text-xs">
                    {portfolioConfig.certifications.map((cert) => (
                      <li key={cert.id} className="text-[#3E3E48] dark:text-[#C5C4D1]">
                        <span className="font-medium text-[#141418] dark:text-[#F4F3F0]">
                          {cert.title}
                        </span>{' '}
                        · {cert.issuer} ({cert.date})
                        {cert.certificateId ? ` · ${cert.certificateId}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-black/8 dark:border-white/10">
              <h3 className="text-xs font-semibold text-[#6B6B7A] dark:text-[#9190A3] mb-1.5">
                Focus Areas
              </h3>
              <p className="text-xs text-[#3E3E48] dark:text-[#C5C4D1]">
                {personal.availability} · {personal.careerInterests.join(', ')}.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="p-6 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#13131A]">
          <h2 className="font-display font-semibold text-lg mb-4">Technical Skills</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {skills.map((cat) => (
              <div
                key={cat.id}
                className="p-4 rounded-xl bg-[#F8F7F4] dark:bg-[#191922] border border-black/6 dark:border-white/8"
              >
                <div className="font-semibold text-[#141418] dark:text-[#F4F3F0] mb-1.5">
                  {cat.title}
                </div>
                <div className="text-[#454552] dark:text-[#C5C4D1] leading-relaxed">
                  {cat.items.map((i) => i.name).join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Summary */}
        <div className="p-6 rounded-2xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#13131A]">
          <h2 className="font-display font-semibold text-lg mb-4">Projects Overview</h2>
          <div className="space-y-4">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                className="pb-4 border-b last:border-b-0 border-black/8 dark:border-white/10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold">
                    {proj.title} — {proj.subtitle}
                  </span>
                  <span className="text-xs font-mono text-[#6D54D6] dark:text-[#B8A9FF]">
                    {proj.status}
                  </span>
                </div>
                <p className="text-xs text-[#454552] dark:text-[#C5C4D1] mt-1">
                  {proj.shortDescription}
                </p>
                <div className="text-[11px] text-[#6B6B7A] dark:text-[#9190A3] mt-1">
                  Tech: {proj.technologies.join(' · ')}
                </div>
              </div>
            ))}

            <div className="pt-2">
              <div className="text-xs font-semibold mb-1">
                Completed React Interactive Applications ({interactiveProjects.length})
              </div>
              <p className="text-xs text-[#52525E] dark:text-[#A4A3B3]">
                {interactiveProjects.map((p) => p.title).join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
