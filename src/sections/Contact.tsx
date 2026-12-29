import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ExternalLink,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/personal';
import { SocialIconSvg } from '../components/SocialIcons';
import { MagneticButton } from '../components/MagneticButton';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; showMailtoFallback?: boolean };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Contact: React.FC = () => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status === 'error' || submitState.status === 'success') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setSubmitState({
        status: 'error',
        message:
          'EmailJS credentials are not configured yet in .env (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY). Use the direct email button below to message Sachin immediately.',
        showMailtoFallback: true,
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          to_name: PERSONAL_INFO.name,
          to_email: PERSONAL_INFO.email,
        },
        { publicKey },
      );

      setValues(INITIAL_VALUES);
      setSubmitState({
        status: 'success',
        message: 'Your message has been delivered successfully. Thank you for reaching out!',
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unable to send message right now.';
      setSubmitState({
        status: 'error',
        message: `Delivery failed: ${errorMessage}. You can also reach out directly via email below.`,
        showMailtoFallback: true,
      });
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(
    `Hi Sachin,\n\n${values.message}\n\nBest,\n${values.name} (${values.email})`,
  )}`;

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Get In Touch"
          title="Let's Build Something Together"
          subtitle="Have an interesting project, opportunity, or idea? I'd love to connect and explore how we can create something meaningful."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details & Coding Profiles */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="glass-card space-y-5 rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">Direct Channels</h3>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#080808]/65 p-4 transition-colors hover:border-[#FF6B35]/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B35]/15 text-[#FF6B35]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Email
                  </div>
                  <div className="mt-0.5 truncate text-sm font-medium text-white">
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#080808]/65 p-4 transition-colors hover:border-[#A855F7]/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A855F7]/15 text-[#A855F7]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Phone
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-white">{PERSONAL_INFO.phone}</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#080808]/65 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                    Location
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-white">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-white">Profiles &amp; Code</h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#080808]/70 px-4 py-3 text-sm transition-all hover:border-[#FF6B35]/50"
                  >
                    <div className="flex items-center gap-3">
                      <SocialIconSvg id={social.id} className="h-4 w-4 text-[#FF6B35]" />
                      <span className="font-medium text-white">{social.label}</span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-white/15 bg-[#080808]/80 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#FF6B35]"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-white/15 bg-[#080808]/80 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#FF6B35]"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Software Engineer role / Project collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-white/15 bg-[#080808]/80 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#FF6B35]"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about your project, team, or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-white/15 bg-[#080808]/80 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[#FF6B35]"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                ) : null}
              </div>

              {/* Real Status Alerts */}
              {submitState.status === 'success' ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitState.message}</span>
                </div>
              ) : null}

              {submitState.status === 'error' ? (
                <div
                  role="alert"
                  className="mt-5 space-y-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{submitState.message}</span>
                  </div>
                  {submitState.showMailtoFallback ? (
                    <div>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 font-medium text-white transition-colors hover:bg-amber-400/25"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email Client ({PERSONAL_INFO.email})</span>
                      </a>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#A1A1AA]">
                  Direct response via EmailJS or{' '}
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-white underline decoration-white/30 underline-offset-4 hover:text-[#FF6B35]"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </p>

                <MagneticButton
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#A855F7] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(255,107,53,0.5)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
