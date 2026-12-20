import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface FeedbackState {
  type: 'success' | 'error';
  message: string;
  id?: string;
}

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: 'error', message: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setFeedback({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (subject.trim().length < 3) {
      setFeedback({ type: 'error', message: 'Please include a short subject.' });
      return;
    }
    if (message.trim().length < 10) {
      setFeedback({ type: 'error', message: 'Please enter a message (at least 10 characters).' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setFeedback({
          type: 'error',
          message: data.error || 'Could not submit your inquiry. Please email directly.',
        });
        return;
      }

      setFeedback({
        type: 'success',
        message: data.message || 'Inquiry saved to the server inbox.',
        id: data.id,
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Unable to reach the server right now. Please email niranjan2007shanmugaselvan@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden border-t border-[#FF2020]/25 bg-[#050505] py-24 lg:py-32"
    >
      {/* Dramatic cinematic bottom spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[70vw] -translate-x-1/2 opacity-25 blur-[130px]"
        style={{ background: 'radial-gradient(ellipse, #FF2020 0%, #8B0000 45%, transparent 72%)' }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* LEFT: Headline & Direct Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-display text-sm font-semibold tracking-[0.28em] text-[#FF2020]">
                GET IN TOUCH
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.02] tracking-[0.02em] text-white">
                LET&apos;S BUILD SOMETHING{' '}
                <span className="crimson-gradient-text">AMAZING TOGETHER.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
                {PROFILE.availability}
              </p>

              <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#FF2020]" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-sm font-medium text-white hover:text-[#FF2020]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 border border-white/15 bg-[#111111] px-2.5 py-1.5 font-display text-[11px] font-semibold tracking-[0.12em] text-white transition-colors hover:border-[#FF2020]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF2020]" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        COPY
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <Github className="h-4 w-4 shrink-0 text-[#FF2020]" />
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-white hover:text-[#FF2020]"
                  >
                    github.com/Niranjan1107
                  </a>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#FF2020]" />
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-white hover:text-[#FF2020]"
                  >
                    linkedin.com/in/niranjans-7a8b71379
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Functional Backend Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="crimson-panel angular-clip p-7 sm:p-10"
            >
              <h3 className="font-display text-2xl font-bold tracking-[0.06em] text-white">
                SEND A MESSAGE
              </h3>
              <p className="mt-1 text-sm text-[#A0A0A0]">
                Validated on the server and saved securely in the portfolio inbox.
              </p>

              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="crimson-website">Website</label>
                <input
                  id="crimson-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="crimson-name"
                    className="font-display text-xs font-semibold tracking-[0.16em] text-white/85"
                  >
                    NAME
                  </label>
                  <input
                    id="crimson-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#666666] transition-colors focus:border-[#FF2020] focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="crimson-email"
                    className="font-display text-xs font-semibold tracking-[0.16em] text-white/85"
                  >
                    EMAIL
                  </label>
                  <input
                    id="crimson-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#666666] transition-colors focus:border-[#FF2020] focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="crimson-subject"
                  className="font-display text-xs font-semibold tracking-[0.16em] text-white/85"
                >
                  SUBJECT
                </label>
                <input
                  id="crimson-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration Inquiry"
                  className="mt-2 w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#666666] transition-colors focus:border-[#FF2020] focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="crimson-message"
                  className="font-display text-xs font-semibold tracking-[0.16em] text-white/85"
                >
                  MESSAGE
                </label>
                <textarea
                  id="crimson-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the opportunity or project..."
                  className="mt-2 w-full resize-y border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#666666] transition-colors focus:border-[#FF2020] focus:outline-none focus:ring-1 focus:ring-[#FF2020]"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-3 border p-4 text-sm ${
                    feedback.type === 'success'
                      ? 'border-[#FF2020]/50 bg-[#1a0505] text-white'
                      : 'border-red-500/50 bg-red-950/40 text-red-100'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2020]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  )}
                  <div>
                    <p className="font-display text-xs font-bold tracking-[0.14em]">
                      {feedback.type === 'success' ? 'MESSAGE RECORDED' : 'SUBMISSION ERROR'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/85">{feedback.message}</p>
                    {feedback.id && (
                      <p className="mt-1 font-mono text-[11px] text-[#FF2020] tabular-nums">
                        REF: {feedback.id}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-7">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="angular-btn-clip inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#FF2020] px-7 py-3 font-display text-sm font-bold tracking-[0.16em] text-white transition-all hover:bg-[#ff3838] hover:shadow-[0_0_30px_rgba(255,32,32,0.6)] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        SEND MESSAGE
                      </>
                    )}
                  </button>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
