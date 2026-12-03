import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

export function ContactSection() {
  const { data } = usePortfolio();
  const { profile } = data;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('AI/ML or Software Engineering Opportunity');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setSubmittedNotice('Please fill out your name, email address, and message.');
      return;
    }

    const mailtoBody = encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`
    );
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;
    window.location.href = mailtoHref;
    setSubmittedNotice(
      `Prepared an email draft to ${profile.email}. You can also copy the email address directly.`
    );
  };

  return (
    <>
      <section id="contact" className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-cyan-400">05. Direct Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
                Let's Build Together
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Available for AI/ML engineering roles, Python & FastAPI backend architecture, and full-stack software development collaborations.
              </p>

              <div className="mt-8 space-y-4 rounded-xl border border-slate-800/90 bg-[#0D121D] p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="truncate text-sm text-slate-200 hover:text-cyan-300"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-700 bg-[#121928] px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{profile.phone}</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-slate-800 pt-4">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#121928] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#121928] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="hud-bracket rounded-xl border border-slate-800/90 bg-[#0D121D] p-6 sm:p-8"
              >
                <h3 className="font-display text-lg font-bold text-slate-50">
                  Send a Direct Message
                </h3>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-800 bg-[#07090E] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-800 bg-[#07090E] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                    Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-800 bg-[#07090E] px-3.5 text-sm text-slate-100 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the role, project scope, or technical collaboration..."
                    className="mt-1.5 w-full rounded-lg border border-slate-800 bg-[#07090E] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>

                {submittedNotice && (
                  <p className="mt-4 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2.5 text-xs text-cyan-200">
                    {submittedNotice}
                  </p>
                )}

                <div className="mt-6 flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Compose Email</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 bg-[#07090E] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React & TypeScript.</p>
          <div className="flex items-center gap-6">
            <a href="#projects" className="hover:text-slate-200">Projects</a>
            <a href="#demos" className="hover:text-slate-200">ML Demos</a>
            <a href="#blog" className="hover:text-slate-200">Blog</a>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200">
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-200">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
