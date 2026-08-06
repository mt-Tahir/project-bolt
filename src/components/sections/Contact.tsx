import { useState, type FormEvent } from 'react';
import { Mail, Phone, Calendar, CheckCircle2, Send, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ContactCard {
  icon: LucideIcon;
  title: string;
  value: string;
  detail: string;
}

const CONTACT_CARDS: ContactCard[] = [
  { icon: Mail, title: 'General', value: 'hello@didwallet.io', detail: 'Questions about the platform' },
  { icon: Phone, title: 'Sales', value: '+1 (415) 555-0142', detail: 'Mon–Fri, 9am–6pm PT' },
  { icon: Calendar, title: 'Book a Demo', value: 'Schedule a call', detail: '30-minute product walkthrough' },
];

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!form.email.trim()) {
      next.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address';
    }
    if (!form.message.trim()) {
      next.message = 'Please enter a message';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setForm({ name: '', email: '', company: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  const update = (field: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-pad">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build identity together"
          description="Tell us about your use case and our team will get back to you within one business day."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-default p-7 md:p-8"
              style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <FloatingInput
                  label="Full Name"
                  value={form.name}
                  onChange={(v) => update('name', v)}
                  error={errors.name}
                  required
                />
                <FloatingInput
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(v) => update('email', v)}
                  error={errors.email}
                  required
                />
              </div>
              <div className="mt-5">
                <FloatingInput
                  label="Company (optional)"
                  value={form.company}
                  onChange={(v) => update('company', v)}
                />
              </div>
              <div className="mt-5">
                <FloatingTextarea
                  label="How can we help?"
                  value={form.message}
                  onChange={(v) => update('message', v)}
                  error={errors.message}
                  required
                />
              </div>

              <button type="submit" className="btn-primary mt-6 w-full justify-center">
                {submitted ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Message Sent
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {submitted && (
                <p className="mt-3 text-center text-sm" style={{ color: 'var(--accent-bright)' }}>
                  Thanks! We will be in touch within one business day.
                </p>
              )}
            </form>
          </Reveal>

          {/* Contact cards */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            {CONTACT_CARDS.map((card, i) => (
              <Reveal key={card.title} delay={i * 100}>
                <ContactCardItem card={card} />
              </Reveal>
            ))}
            <Reveal delay={300}>
              <div
                className="rounded-2xl border p-6"
                style={{ borderColor: 'var(--accent-bright)', background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(34,211,238,0.05))' }}
              >
                <h4 className="font-display text-lg font-bold">Enterprise inquiry?</h4>
                <p className="mt-1.5 text-sm text-muted">
                  For custom SLAs, on-premise deployment, or compliance reviews, request a demo and our
                  solutions team will prepare a tailored proposal.
                </p>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary mt-4 w-full justify-center"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Demo
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingInput({
  label,
  value,
  onChange,
  error,
  type = 'text',
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        className="peer w-full rounded-xl border bg-transparent px-4 pb-2 pt-6 text-sm outline-none transition-colors"
        style={{
          borderColor: error ? 'var(--error)' : 'var(--border-strong)',
          color: 'var(--text)',
        }}
        placeholder=" "
      />
      <label
        className="pointer-events-none absolute left-4 top-4 origin-left transition-all duration-200"
        style={{
          transform: active ? 'translateY(-10px) scale(0.8)' : 'translateY(0) scale(1)',
          color: error ? 'var(--error)' : active ? 'var(--accent-bright)' : 'var(--text-subtle)',
        }}
      >
        {label}{required ? ' *' : ''}
      </label>
      {error && <p className="mt-1.5 text-xs" style={{ color: 'var(--error)' }}>{error}</p>}
    </div>
  );
}

function FloatingTextarea({
  label,
  value,
  onChange,
  error,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <textarea
        value={value}
        required={required}
        rows={4}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        className="peer w-full resize-none rounded-xl border bg-transparent px-4 pb-2 pt-6 text-sm outline-none transition-colors"
        style={{
          borderColor: error ? 'var(--error)' : 'var(--border-strong)',
          color: 'var(--text)',
        }}
        placeholder=" "
      />
      <label
        className="pointer-events-none absolute left-4 top-4 origin-left transition-all duration-200"
        style={{
          transform: active ? 'translateY(-10px) scale(0.8)' : 'translateY(0) scale(1)',
          color: error ? 'var(--error)' : active ? 'var(--accent-bright)' : 'var(--text-subtle)',
        }}
      >
        {label}{required ? ' *' : ''}
      </label>
      {error && <p className="mt-1.5 text-xs" style={{ color: 'var(--error)' }}>{error}</p>}
    </div>
  );
}

function ContactCardItem({ card }: { card: ContactCard }) {
  const Icon = card.icon;
  return (
    <div
      className="group flex items-start gap-4 rounded-2xl border border-default p-5 transition-colors hover:border-strong"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-elevated)' }}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110" style={{ background: 'rgba(16,185,129,0.12)' }}>
        <Icon className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-subtle">{card.title}</p>
        <p className="mt-0.5 font-semibold">{card.value}</p>
        <p className="mt-0.5 text-sm text-subtle">{card.detail}</p>
      </div>
    </div>
  );
}
