import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !progressBarRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressBarRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.exp-responsibility-item', {
        opacity: 0,
        y: 14,
        stagger: 0.06,
        duration: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.exp-responsibility-list',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="py-16 sm:py-24 border-t border-black/8 dark:border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-2xl"
        >
          <p className="text-xs font-medium tracking-wide text-[#6D54D6] dark:text-[#B8A9FF] mb-2">
            03. Experience
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance">
            Full-stack work during my internship.
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-8 space-y-6">
          {/* Progressive vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 top-2 bottom-2 w-[2px] rounded-full bg-black/8 dark:bg-white/10 overflow-hidden"
          >
            <div
              ref={progressBarRef}
              className="w-full h-full origin-top bg-[#6D54D6] dark:bg-[#B8A9FF]"
            />
          </div>

          {portfolioConfig.experience.map((exp) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-6 sm:p-8 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]"
            >
              {/* Timeline anchor marker */}
              <div
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-8 w-3.5 h-3.5 rounded-full border-2 border-[#6D54D6] dark:border-[#B8A9FF] bg-[#F8F7F4] dark:bg-[#0B0B0F]"
              />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-black/8 dark:border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23] flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5 text-[#6D54D6] dark:text-[#B8A9FF]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#141418] dark:text-[#F4F3F0]">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-[#52525E] dark:text-[#A4A3B3]">
                      <span className="font-medium text-[#6D54D6] dark:text-[#B8A9FF]">
                        {exp.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#52525E] dark:text-[#A4A3B3]">
                  <Calendar className="w-3.5 h-3.5 text-[#6D54D6] dark:text-[#B8A9FF]" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <div className="pt-6">
                <h4 className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3] mb-4">
                  What I Worked On
                </h4>
                <ul className="exp-responsibility-list grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="exp-responsibility-item flex items-start gap-2.5 text-sm leading-relaxed text-[#3E3E48] dark:text-[#C5C4D1]"
                    >
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#6D54D6] dark:text-[#B8A9FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 sm:py-24 border-t border-black/8 dark:border-white/10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-2xl"
        >
          <p className="text-xs font-medium tracking-wide text-[#6D54D6] dark:text-[#B8A9FF] mb-2">
            05. Education
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance">
            Degree &amp; certifications.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-4">
            {portfolioConfig.education.map((edu) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35 }}
                className="p-6 sm:p-7 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#1A1A23] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-[#6D54D6] dark:text-[#B8A9FF]" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-lg text-[#141418] dark:text-[#F4F3F0]">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-sm text-[#52525E] dark:text-[#A4A3B3] mt-0.5">
                        {edu.location}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-mono tabular-nums font-medium text-[#6D54D6] dark:text-[#B8A9FF] whitespace-nowrap">
                    {edu.graduationYear}
                  </span>
                </div>

                <div className="pt-4 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6B7A] dark:text-[#9190A3]">
                  <span>Status: {edu.status}</span>
                  <span>{edu.institution}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Editable Certifications Block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A]"
          >
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-5 h-5 text-[#6D54D6] dark:text-[#B8A9FF]" />
              <h3 className="font-display font-semibold text-lg text-[#141418] dark:text-[#F4F3F0]">
                Certifications
              </h3>
            </div>

            {portfolioConfig.certifications.length > 0 ? (
              <ul className="space-y-3">
                {portfolioConfig.certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="pb-3 border-b last:border-b-0 border-black/8 dark:border-white/10"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-medium text-[#141418] dark:text-[#F4F3F0]">
                        {cert.title}
                      </div>
                      {cert.certificateId && (
                        <span className="font-mono text-[11px] text-[#6D54D6] dark:text-[#B8A9FF] shrink-0">
                          {cert.certificateId}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#52525E] dark:text-[#A4A3B3] mt-0.5">
                      {cert.issuer} · {cert.date}
                    </div>
                    {cert.details && (
                      <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mt-1">
                        {cert.details}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-4 rounded-xl bg-[#F8F7F4] dark:bg-[#191922] border border-black/6 dark:border-white/8 text-sm text-[#52525E] dark:text-[#A4A3B3] leading-relaxed">
                Certifications will be added here as I complete them.
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
