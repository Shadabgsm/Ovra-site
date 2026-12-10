import { useState } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Instagram, MessageCircle } from 'lucide-react';
import {
  DEFAULT_WHATSAPP_MESSAGE,
  STUDIO_CONFIG,
  buildWhatsAppUrl,
  getInstagramProfileUrl,
} from '../data/studioData';

const PROJECT_TYPES = [
  'Wedding Films',
  'Commercial Films',
  'Events & Celebrations',
  'Color Grading & Post Production',
] as const;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function CtaAndContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    | { type: 'idle' }
    | { type: 'sent'; detail: string }
    | { type: 'dispatch'; whatsappHref: string; mailtoHref: string }
    | { type: 'error'; detail: string }
  >({ type: 'idle' });

  const whatsappDirectHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const instagramHref = getInstagramProfileUrl();

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Tell us briefly about your footage and timeline.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setStatus({ type: 'idle' });
      return;
    }

    const bodyText = `Inquiry from ${name.trim()} (${email.trim()})\nProject Type: ${projectType}\nDetails: ${message.trim()}`;
    const whatsappHref = buildWhatsAppUrl(bodyText);
    const mailtoHref = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(
      `ovracreatives Studio Inquiry — ${projectType}`
    )}&body=${encodeURIComponent(bodyText)}`;

    if (STUDIO_CONFIG.inquiryEndpoint.trim().length > 0) {
      setSubmitting(true);
      try {
        const res = await fetch(STUDIO_CONFIG.inquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            projectType,
            message: message.trim(),
          }),
        });
        const data = (await res.json().catch(() => null)) as {
          ok?: boolean;
          message?: string;
          error?: string;
        } | null;

        if (!res.ok || (data && data.ok === false)) {
          throw new Error(data?.error || 'Request failed');
        }

        setStatus({
          type: 'sent',
          detail:
            data?.message || 'Inquiry submitted. Our studio will respond within 24 hours.',
        });
        setName('');
        setEmail('');
        setMessage('');
      } catch (err) {
        setStatus({
          type: 'error',
          detail:
            err instanceof Error && err.message !== 'Request failed'
              ? err.message
              : 'Could not reach the submission service. You can submit directly on FormNX or WhatsApp.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setStatus({ type: 'dispatch', whatsappHref, mailtoHref });
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#0D0D0C] text-[#FAF3EB] py-24 sm:py-32 border-b border-[#272522]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Direct Editorial Invitation + WhatsApp / Instagram */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#9E978E] mb-4">
              START A PROJECT
            </p>
            <h2
              className="font-display text-4xl sm:text-6xl font-normal leading-[1.03] tracking-tight text-[#FAF3EB]"
              style={{ textWrap: 'balance' }}
            >
              Have a Story Worth Telling?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#9E978E] max-w-md">
              Share your footage link or shoot dates directly on WhatsApp or Instagram, or
              write to us here.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#0D0D0C] bg-[#FAF3EB] hover:bg-[#EAE0D3] transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF3EB] border border-[#FAF3EB]/35 hover:border-[#FAF3EB] transition-colors min-h-[44px]"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>

            <div className="mt-12 pt-8 border-t border-[#272522] space-y-3 text-sm text-[#9E978E]">
              <div className="flex items-center justify-between gap-4">
                <span>WhatsApp</span>
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF3EB] hover:opacity-75 transition-opacity"
                >
                  9089789809
                </a>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Instagram</span>
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FAF3EB] hover:opacity-75 transition-opacity"
                >
                  @{STUDIO_CONFIG.instagramUsername}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Email</span>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="text-[#FAF3EB] hover:opacity-75 transition-opacity"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Studio</span>
                <span className="text-[#FAF3EB]">{STUDIO_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Underline Inquiry Form */}
          <div className="lg:col-span-7 lg:pl-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="editorial-name"
                    className="block text-[11px] font-medium tracking-[0.18em] text-[#9E978E] mb-2"
                  >
                    NAME
                  </label>
                  <input
                    id="editorial-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full py-3 bg-transparent text-sm text-[#FAF3EB] placeholder:text-[#5E574F] border-b border-[#272522] focus:outline-none focus:border-[#FAF3EB] transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E57373]">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="editorial-email"
                    className="block text-[11px] font-medium tracking-[0.18em] text-[#9E978E] mb-2"
                  >
                    EMAIL
                  </label>
                  <input
                    id="editorial-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full py-3 bg-transparent text-sm text-[#FAF3EB] placeholder:text-[#5E574F] border-b border-[#272522] focus:outline-none focus:border-[#FAF3EB] transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E57373]">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="editorial-type"
                  className="block text-[11px] font-medium tracking-[0.18em] text-[#9E978E] mb-2"
                >
                  PROJECT TYPE
                </label>
                <select
                  id="editorial-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full py-3 bg-[#0D0D0C] text-sm text-[#FAF3EB] border-b border-[#272522] focus:outline-none focus:border-[#FAF3EB] transition-colors"
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="editorial-message"
                  className="block text-[11px] font-medium tracking-[0.18em] text-[#9E978E] mb-2"
                >
                  PROJECT BRIEF
                </label>
                <textarea
                  id="editorial-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share footage details, deliverables, and timeline..."
                  className="w-full py-3 bg-transparent text-sm text-[#FAF3EB] placeholder:text-[#5E574F] border-b border-[#272522] focus:outline-none focus:border-[#FAF3EB] transition-colors resize-y"
                />
                {errors.message && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#E57373]">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#0D0D0C] bg-[#FAF3EB] hover:bg-[#EAE0D3] disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {status.type === 'sent' && (
                <div className="pt-2 flex items-center gap-2.5 text-sm text-[#FAF3EB]">
                  <CheckCircle2 className="w-4 h-4 text-[#C7B8A1]" />
                  <span>{status.detail}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="pt-2 space-y-2.5 text-sm text-[#E57373]">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{status.detail}</span>
                  </div>
                  <a
                    href={STUDIO_CONFIG.formnxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF3EB] underline underline-offset-4 hover:opacity-80"
                  >
                    <span>Open inquiry form on FormNX</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {status.type === 'dispatch' && (
                <div className="p-5 border border-[#272522] bg-[#141413] space-y-3">
                  <p className="text-xs text-[#9E978E]">
                    Brief validated. Dispatch directly via WhatsApp or Email:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={status.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#0D0D0C] bg-[#FAF3EB] hover:bg-[#EAE0D3]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={status.mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FAF3EB] border border-[#FAF3EB]/30 hover:border-[#FAF3EB]"
                    >
                      <span>Open Email Client</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
