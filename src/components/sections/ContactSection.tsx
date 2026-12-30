import React, { useState } from 'react';
import { Check, Code2, Copy, FileText, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { submitContactMessage } from '../../services/portfolioApi';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { CareerAvailabilityCard } from './CareerAvailabilityCard';

export const ContactSection: React.FC = () => {
  const { data, showToast } = usePortfolio();
  const { profile } = data;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [slowRequest, setSlowRequest] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      showToast(`Copied ${profile.email}`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast(profile.email, 'info');
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    if (!name.trim() || !email.trim() || !message.trim()) {
      showToast('Please fill out all fields.', 'error');
      return;
    }

    setSubmitting(true);
    setSlowRequest(false);
    const wakeTimer = window.setTimeout(() => setSlowRequest(true), 3500);
    try {
      if (profile.apiBaseUrl.trim()) {
        await submitContactMessage(profile.apiBaseUrl, {
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        });
        showToast('Message sent successfully.');
      } else if (profile.formspreeEndpoint.trim()) {
        const res = await fetch(profile.formspreeEndpoint.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        showToast('Message sent successfully.');
      } else {
        const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
        const body = encodeURIComponent(
          `Hi ${profile.name},\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
        );
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        showToast('Email draft opened in your mail client.');
      }
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
      setWebsite('');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Could not send message.';
      showToast(msg, 'error');
    } finally {
      window.clearTimeout(wakeTimer);
      setSlowRequest(false);
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something"
            accentWord="worth shipping"
            description="Available for Senior Frontend, React/TypeScript Architecture, and Full Stack conversations."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <CareerAvailabilityCard />

            <SpotlightCard className="flex items-center justify-between gap-3 p-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="block truncate text-sm font-semibold text-ink hover:text-accent"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-elevated text-muted hover:text-accent sm:h-9 sm:w-9"
              >
                {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
              </button>
            </SpotlightCard>

            <SpotlightCard className="flex items-center gap-3.5 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Location</p>
                <p className="text-sm font-semibold text-ink">{profile.location}</p>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-2.5 pt-1 min-[420px]:grid-cols-2">
              <Button
                variant="primary"
                onClick={() =>
                  profile.resumePdfUrl
                    ? window.open(profile.resumePdfUrl, '_blank', 'noopener,noreferrer')
                    : window.print()
                }
                className="min-h-[44px] justify-center text-xs sm:min-h-0"
              >
                <FileText className="h-4 w-4" />
                {profile.resumePdfUrl ? 'Download Resume' : 'Print / Save Resume'}
              </Button>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-accent/35 bg-accent/10 px-4 py-2.5 text-xs font-semibold text-accent transition hover:bg-accent/20 sm:min-h-0"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs font-medium text-ink transition hover:border-accent/45 hover:text-accent sm:min-h-0"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn Profile
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs font-medium text-ink transition hover:border-accent/45 hover:text-accent sm:min-h-0"
              >
                <Github className="h-4 w-4" />
                GitHub Profile
              </a>
            </div>
            {profile.leetcodeUrl && (
              <a
                href={profile.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-xs font-medium text-muted transition hover:border-accent/45 hover:text-accent sm:min-h-0 sm:py-2"
              >
                <Code2 className="h-3.5 w-3.5" />
                LeetCode ({profile.leetcodeSolved} solved)
              </a>
            )}
          </div>

          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit}>
              <h3 className="mb-5 font-display text-xl font-bold text-ink">Send a note</h3>

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="mb-1.5 block font-mono text-[11px] text-muted">
                    NAME
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="mb-1.5 block font-mono text-[11px] text-muted">
                    EMAIL
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="c-msg" className="mb-1.5 block font-mono text-[11px] text-muted">
                  MESSAGE
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about the role, project, or timeline..."
                  className="w-full resize-none rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent/60 focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <Button type="submit" variant="primary" disabled={submitting} className="min-h-[44px] w-full sm:min-h-0 sm:w-auto">
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
                {sent && !submitting && (
                  <span className="font-mono text-xs text-accent">
                    Received — thanks for reaching out.
                  </span>
                )}
              </div>

              {slowRequest && submitting && (
                <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 font-mono text-[11px] text-amber-500">
                  Sending your message — please hold on.
                </p>
              )}
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};
