import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, CheckCircle2, Copy, Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { MagneticWrapper } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.links.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 2) {
      setError('Please provide a subject (at least 2 characters).');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a brief message (at least 10 characters).');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setError(data.error || 'Unable to submit message. Please check your inputs.');
      } else {
        setSuccessMsg(data.message || 'Message submitted successfully.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setError('Network error while sending message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const { links, personal } = portfolioConfig;

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-black/8 dark:border-white/10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-2xl"
        >
          <p className="text-xs font-medium tracking-wide text-[#6D54D6] dark:text-[#B8A9FF] mb-2">
            06. Let&apos;s Connect
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141418] dark:text-[#F4F3F0] text-balance">
            Let&apos;s build something amazing together.
          </h2>
          <p className="mt-3 text-base text-[#52525E] dark:text-[#A4A3B3] leading-relaxed">
            Have an idea, a project, or just want to connect? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details & Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div>
                <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mb-1">
                  Current Status
                </div>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#141418] dark:text-[#F4F3F0]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>{personal.availability}</span>
                </div>
              </div>

              <div>
                <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mb-1">Location</div>
                <div className="inline-flex items-center gap-2 text-sm text-[#141418] dark:text-[#F4F3F0]">
                  <MapPin className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF]" />
                  <span>{personal.location}</span>
                </div>
              </div>

              <div>
                <div className="text-xs text-[#6B6B7A] dark:text-[#9190A3] mb-1">Direct Email</div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${links.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#141418] dark:text-[#F4F3F0] hover:text-[#6D54D6] dark:hover:text-[#B8A9FF] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#6D54D6] dark:text-[#B8A9FF]" />
                    <span>{links.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-lg border border-black/10 dark:border-white/12 bg-[#F8F7F4] dark:bg-[#191922] text-[#52525E] dark:text-[#A4A3B3] hover:text-[#141418] dark:hover:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-black/8 dark:border-white/10 space-y-3">
              <div className="text-xs font-medium text-[#6B6B7A] dark:text-[#9190A3]">
                Connect Online
              </div>
              <div className="flex items-center gap-2.5">
                {links.githubUrl ? (
                  <MagneticWrapper strength={0.25}>
                    <a
                      href={links.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </MagneticWrapper>
                ) : (
                  <MagneticWrapper strength={0.25}>
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById('github')?.scrollIntoView({ behavior: 'smooth' })
                      }
                      aria-label="View GitHub Repositories"
                      title="GitHub"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Github className="w-4 h-4" />
                    </button>
                  </MagneticWrapper>
                )}

                {links.linkedinUrl ? (
                  <MagneticWrapper strength={0.25}>
                    <a
                      href={links.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </MagneticWrapper>
                ) : (
                  <MagneticWrapper strength={0.25}>
                    <a
                      href={`mailto:${links.email}?subject=Connecting%20via%20Portfolio`}
                      aria-label="Connect via Email for LinkedIn"
                      title="LinkedIn"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </MagneticWrapper>
                )}

                <MagneticWrapper strength={0.25}>
                  <a
                    href={`mailto:${links.email}`}
                    aria-label="Send Direct Email"
                    title="Email"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-black/10 dark:border-white/12 text-[#141418] dark:text-[#F4F3F0] hover:border-[#6D54D6] dark:hover:border-[#B8A9FF] hover:-translate-y-0.5 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </MagneticWrapper>
              </div>
            </div>
          </motion.div>

          {/* Clean Contact Form: Name, Email, Subject, Message */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-black/8 dark:border-white/10 bg-white dark:bg-[#13131A] space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-medium text-[#52525E] dark:text-[#A4A3B3]">
                  Name *
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm rounded-xl border border-black/12 dark:border-white/14 bg-[#F8F7F4] dark:bg-[#191922] focus:outline-none focus:ring-2 focus:ring-[#6D54D6] dark:focus:ring-[#B8A9FF]"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#52525E] dark:text-[#A4A3B3]">
                  Email *
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm rounded-xl border border-black/12 dark:border-white/14 bg-[#F8F7F4] dark:bg-[#191922] focus:outline-none focus:ring-2 focus:ring-[#6D54D6] dark:focus:ring-[#B8A9FF]"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-[#52525E] dark:text-[#A4A3B3]">
                Subject *
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration, creative idea, or hello"
                className="mt-1.5 w-full px-3.5 py-2.5 text-sm rounded-xl border border-black/12 dark:border-white/14 bg-[#F8F7F4] dark:bg-[#191922] focus:outline-none focus:ring-2 focus:ring-[#6D54D6] dark:focus:ring-[#B8A9FF]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[#52525E] dark:text-[#A4A3B3]">
                Message *
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about what you're building or how we can collaborate..."
                className="mt-1.5 w-full px-3.5 py-2.5 text-sm rounded-xl border border-black/12 dark:border-white/14 bg-[#F8F7F4] dark:bg-[#191922] focus:outline-none focus:ring-2 focus:ring-[#6D54D6] dark:focus:ring-[#B8A9FF] resize-y"
              />
            </label>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-600 dark:text-red-300"
              >
                {error}
              </motion.div>
            )}

            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </motion.div>
            )}

            <div className="pt-2">
              <MagneticWrapper>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl bg-[#6D54D6] text-white hover:bg-[#5B42C4] dark:bg-[#B8A9FF] dark:text-[#0B0B0F] dark:hover:bg-[#CFC4FF] disabled:opacity-50 transition-colors"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </MagneticWrapper>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
