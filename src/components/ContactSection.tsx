import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Briefcase,
} from 'lucide-react';
import { portfolioConfig, type ContactChannel } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { CornerGlints } from './CornerGlints';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'error'; detail: string }
  | { kind: 'handoff'; mailtoHref: string; whatsappHref: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ChannelIcon({ id }: { id: ContactChannel['id'] }) {
  switch (id) {
    case 'email':
      return <Mail className="w-4 h-4 text-sky-300" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4 text-emerald-300" aria-hidden="true" />;
    case 'fiverr':
      return <Briefcase className="w-4 h-4 text-sky-300" aria-hidden="true" />;
    case 'github':
      return <Github className="w-4 h-4 text-slate-200" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4 text-blue-300" aria-hidden="true" />;
  }
}

interface ContactSectionProps {
  prefill?: { subject: string; message?: string; token: number } | null;
}

export function ContactSection({ prefill }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });

  useEffect(() => {
    if (!prefill?.subject) return;
    setSubject(prefill.subject);
    if (prefill.message) {
      setMessage(prefill.message);
      setErrors((prev) => ({ ...prev, subject: undefined, message: undefined }));
    } else {
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
    setSubmitState({ kind: 'idle' });
  }, [prefill?.token, prefill?.subject, prefill?.message]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: ignore if clipboard API is unavailable
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please add a short project or inquiry subject.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please include a few details (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({ kind: 'idle' });
      return;
    }

    const endpoint = portfolioConfig.contactFormEndpoint.trim();

    // Never show a fake success message when no backend/form endpoint is configured.
    if (!endpoint) {
      const compiledBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
      const mailtoHref = `mailto:${encodeURIComponent(portfolioConfig.emailAddress)}?subject=${encodeURIComponent(
        subject.trim()
      )}&body=${encodeURIComponent(compiledBody)}`;
      const waDigits = portfolioConfig.whatsappNumber.replace(/[^\d]/g, '');
      const whatsappHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hi Ashiq, ${subject.trim()}\n\n${compiledBody}`
      )}`;
      setSubmitState({ kind: 'handoff', mailtoHref, whatsappHref });
      return;
    }

    setSubmitState({ kind: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`);
      }

      setSubmitState({ kind: 'sent' });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      const detail =
        err instanceof Error
          ? err.message
          : 'Unable to send right now. Please use Email or WhatsApp directly.';
      setSubmitState({ kind: 'error', detail });
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase mb-2">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Start a conversation about your next build.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
            Available for full-stack React, Python &amp; Laravel builds, WordPress performance work, VPS provisioning, and R2 media pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Direct Channels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden lg:col-span-5 rounded-[30px] p-6 sm:p-8 bg-[#0c1220]/92 backdrop-blur-xl border border-white/[0.16] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_0_rgba(255,255,255,0.14)] flex flex-col justify-between gap-6"
          >
            <CornerGlints accent="blue" />
            <div>
              <h3 className="font-display text-lg font-semibold text-white">Direct Channels</h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Reach out directly on your preferred platform.
              </p>

              <div className="mt-6 divide-y divide-white/[0.1]">
                {portfolioConfig.contactChannels.map((channel) => (
                  <div key={channel.id} className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#131b2e] border border-white/[0.14] flex items-center justify-center shrink-0">
                        <ChannelIcon id={channel.id} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-300">{channel.label}</p>
                        <p className="text-sm font-semibold text-white truncate">
                          {channel.value}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {channel.id === 'email' && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-100 hover:text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.16] transition-colors"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                      <a
                        href={channel.href}
                        target={channel.id === 'email' ? undefined : '_blank'}
                        rel={channel.id === 'email' ? undefined : 'noreferrer'}
                        aria-label={channel.actionLabel}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-100 hover:text-white bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.16] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/[0.1] text-xs sm:text-sm text-slate-300 leading-relaxed">
              Based in {portfolioConfig.location} (UTC+6). Typical reply within one business day.
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden lg:col-span-7 rounded-[30px] p-6 sm:p-8 bg-[#0c1220]/92 backdrop-blur-xl border border-white/[0.16] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.88),inset_0_1px_0_0_rgba(255,255,255,0.14)]"
          >
            <CornerGlints accent="violet" />
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-100 mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.2] hover:border-white/[0.32] text-[15px] text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-100 mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.2] hover:border-white/[0.32] text-[15px] text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-100 mb-2">
                  Project / Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="React, Python, or Laravel build & Cloudflare R2 setup"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.2] hover:border-white/[0.32] text-[15px] text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 transition-colors"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-100 mb-2">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share your goals, tech stack, timeline, or server setup requirements..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.2] hover:border-white/[0.32] text-[15px] text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-rose-300" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honest Submission States */}
              {submitState.kind === 'sent' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-400/35 flex items-start gap-3 text-sm text-emerald-100"
                >
                  <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Thank you — your message was delivered. I will respond shortly.</span>
                </div>
              )}

              {submitState.kind === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-rose-950/60 border border-rose-400/35 flex items-start gap-3 text-sm text-rose-100"
                >
                  <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.detail}</span>
                </div>
              )}

              {submitState.kind === 'handoff' && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#0f1c33] border border-sky-400/35 space-y-3 text-sm text-slate-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                      Your message is validated and ready. Since no external form service endpoint is configured yet in{' '}
                      <code className="font-mono text-sky-300">portfolio.ts</code>, send it directly via your email app or WhatsApp:
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submitState.mailtoHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Pre-filled Email</span>
                    </a>
                    <a
                      href={submitState.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-white/[0.1] hover:bg-white/[0.16] border border-white/[0.18] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-1">
                <MagneticButton
                  type="submit"
                  disabled={submitState.kind === 'submitting'}
                  className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 border border-white/25 shadow-[0_12px_28px_-10px_rgba(59,130,246,0.65),inset_0_1px_0_0_rgba(255,255,255,0.28)] disabled:opacity-60"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submitState.kind === 'submitting' ? 'Sending...' : 'Prepare & Send Message'}
                  </span>
                </MagneticButton>

                <span className="text-xs text-slate-300 text-center sm:text-right">
                  Validated client-side · No fake confirmation
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
