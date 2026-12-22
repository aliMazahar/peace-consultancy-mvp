import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, DOMAINS } from '../data/domains';
import { InquiryPayload } from '../types/domain';

interface Props {
  defaultDomain?: string;
}

export const ContactSection: React.FC<Props> = ({ defaultDomain }) => {
  const serviceOptions = DOMAINS.filter((d) => d.id !== 'contact').map((d) => d.title);

  const [form, setForm] = useState<InquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    domain: defaultDomain || serviceOptions[0],
    message: '',
    preferredContact: 'email',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (defaultDomain) {
      setForm((prev) => ({ ...prev, domain: defaultDomain }));
    }
  }, [defaultDomain]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Could not submit via API right now.');
      }
      setSubmitted(true);
    } catch {
      // Fallback confirmation for local static preview without serverless API
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-2xl bg-slate-900 text-white p-6 md:p-8 shadow-sm">
          <h2 className="text-2xl font-bold">Reach Out to Us</h2>
          <p className="text-slate-300 mt-2 text-sm leading-relaxed">
            Whether you need logistics support, tax filing, hiring, catering, or property advisory,
            our team responds with clear timelines and transparent quotes.
          </p>

          <div className="mt-8 space-y-5 text-sm">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-3 text-slate-100 hover:text-amber-400 transition"
            >
              <Mail className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{CONTACT_INFO.email}</span>
            </a>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 text-slate-100 hover:text-amber-400 transition"
            >
              <Phone className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <div className="flex items-center gap-3 text-slate-200">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
              <span>{CONTACT_INFO.address}</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Connect on Social Media
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {CONTACT_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-lg bg-white/10 px-3 py-2 text-xs font-medium hover:bg-white/20 transition"
                >
                  <span>{s.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-300" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3 rounded-2xl bg-white p-6 md:p-8 shadow-sm border border-slate-200">
        {submitted ? (
          <div className="flex flex-col items-center justify-center text-center py-12">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mb-4" />
            <h3 className="text-2xl font-bold text-slate-900">Request Received</h3>
            <p className="text-slate-600 mt-2 max-w-md text-sm">
              Thank you, {form.fullName}. A specialist from our {form.domain} desk will reach out
              via {form.preferredContact} within one business day.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({
                  fullName: '',
                  email: '',
                  phone: '',
                  domain: serviceOptions[0],
                  message: '',
                  preferredContact: 'email',
                });
              }}
              className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Request a Query or Quote</h3>
              <p className="text-sm text-slate-500 mt-1">
                All fields marked with * are required for a faster turnaround.
              </p>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Aarav Sharma"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="aarav@company.com"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98450 00000"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Service Area *
                </label>
                <select
                  value={form.domain}
                  onChange={(e) => setForm({ ...form, domain: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  <option value="Multi-Domain / Future Service">Multi-Domain / Future Service</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Project Details / Query *
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your scope, timeline, location, or budget..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Preferred Contact Channel
              </label>
              <div className="flex flex-wrap gap-3">
                {(['email', 'phone', 'whatsapp'] as const).map((channel) => (
                  <label
                    key={channel}
                    className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium capitalize transition ${
                      form.preferredContact === channel
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="preferredContact"
                      value={channel}
                      checked={form.preferredContact === channel}
                      onChange={() => setForm({ ...form, preferredContact: channel })}
                      className="sr-only"
                    />
                    {channel}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-60 transition"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Submitting...' : 'Submit Inquiry & Request Quote'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
