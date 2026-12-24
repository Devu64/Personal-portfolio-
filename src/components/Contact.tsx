import { Award, CheckCircle2, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/resume';
import { useReveal } from '../hooks/useReveal';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const { ref, isVisible } = useReveal();
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`,
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-black/8 py-20 sm:py-28 dark:border-white/8"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: details & social links */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-[#9A6200] dark:text-[#E5A93C]">
              06. Contact
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111114] sm:text-4xl dark:text-[#F4F4F5]">
              Let’s connect
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Open to Software Developer, Python Developer, and Full-Stack opportunities, internships, and collaborative projects. Reach out directly via email or the form.
            </p>

            <div className="mt-8 space-y-3 border-t border-black/10 pt-8 dark:border-white/10">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-h-[48px] items-center gap-3 rounded-xl border border-black/8 bg-white px-4 py-3 text-sm font-medium text-[#111114] transition-colors hover:border-[#9A6200]/45 dark:border-white/8 dark:bg-[#111115] dark:text-[#F4F4F5] dark:hover:border-[#E5A93C]/45"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#9A6200] dark:text-[#E5A93C]" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[48px] items-center gap-3 rounded-xl border border-black/8 bg-white px-4 py-3 text-sm font-medium text-[#111114] transition-colors hover:border-[#9A6200]/45 dark:border-white/8 dark:bg-[#111115] dark:text-[#F4F4F5] dark:hover:border-[#E5A93C]/45"
              >
                <Github className="h-4 w-4 shrink-0 text-[#9A6200] dark:text-[#E5A93C]" />
                <span className="truncate">{PROFILE.githubLabel}</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[48px] items-center gap-3 rounded-xl border border-black/8 bg-white px-4 py-3 text-sm font-medium text-[#111114] transition-colors hover:border-[#9A6200]/45 dark:border-white/8 dark:bg-[#111115] dark:text-[#F4F4F5] dark:hover:border-[#E5A93C]/45"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-[#9A6200] dark:text-[#E5A93C]" />
                <span className="truncate">{PROFILE.linkedinLabel}</span>
              </a>

              <a
                href={PROFILE.credlyUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[48px] items-center gap-3 rounded-xl border border-black/8 bg-white px-4 py-3 text-sm font-medium text-[#111114] transition-colors hover:border-[#9A6200]/45 dark:border-white/8 dark:bg-[#111115] dark:text-[#F4F4F5] dark:hover:border-[#E5A93C]/45"
              >
                <Award className="h-4 w-4 shrink-0 text-[#9A6200] dark:text-[#E5A93C]" />
                <span className="truncate">{PROFILE.credlyLabel}</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="flex min-h-[48px] items-center gap-3 rounded-xl border border-black/8 bg-white px-4 py-3 text-sm font-medium tabular-nums text-[#111114] transition-colors hover:border-[#9A6200]/45 dark:border-white/8 dark:bg-[#111115] dark:text-[#F4F4F5] dark:hover:border-[#E5A93C]/45"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#9A6200] dark:text-[#E5A93C]" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          {/* Right column: validated message form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-[#111115]">
              {submitted ? (
                <div className="py-6">
                  <CheckCircle2 className="h-9 w-9 text-[#9A6200] dark:text-[#E5A93C]" />
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#111114] dark:text-[#F4F4F5]">
                    Message ready to send
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    Thank you, {form.name}. Because this is a static portfolio site, click below to open your email app pre-filled with your message directly to {PROFILE.email}.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111114] px-5 py-2.5 text-sm font-semibold text-[#F8F8FA] transition-colors hover:bg-[#27272A] dark:bg-[#E5A93C] dark:text-[#09090B] dark:hover:bg-[#F0B851]"
                    >
                      <Send className="h-4 w-4" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', message: '' });
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-black/15 px-5 py-2.5 text-sm font-medium text-[#3F3F46] transition-colors hover:text-[#111114] dark:border-white/15 dark:text-[#D4D4D8] dark:hover:text-[#F4F4F5]"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-medium text-[#111114] dark:text-[#F4F4F5]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-black/12 bg-[#F8F8FA] px-4 py-3 text-sm text-[#111114] placeholder:text-[#71717A] transition-colors focus:border-[#9A6200] focus:outline-none dark:border-white/12 dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#E5A93C]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-medium text-[#111114] dark:text-[#F4F4F5]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-black/12 bg-[#F8F8FA] px-4 py-3 text-sm text-[#111114] placeholder:text-[#71717A] transition-colors focus:border-[#9A6200] focus:outline-none dark:border-white/12 dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#E5A93C]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium text-[#111114] dark:text-[#F4F4F5]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Share details about an opportunity, project, or collaboration..."
                      className="w-full resize-y rounded-lg border border-black/12 bg-[#F8F8FA] px-4 py-3 text-sm text-[#111114] placeholder:text-[#71717A] transition-colors focus:border-[#9A6200] focus:outline-none dark:border-white/12 dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#71717A] dark:focus:border-[#E5A93C]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#111114] px-6 py-3 text-sm font-semibold text-[#F8F8FA] transition-all duration-150 hover:bg-[#27272A] active:scale-[0.98] dark:bg-[#E5A93C] dark:text-[#09090B] dark:hover:bg-[#F0B851]"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
