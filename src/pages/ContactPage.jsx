import { useState } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, Phone, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import MainLayout from '../components/layout/MainLayout';
import { useData } from '../hooks/useData';
import { validateContactForm } from '../utils/validators';

export default function ContactPage() {
  const { submitContactInquiry } = useData();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please review the highlighted fields.');
      return;
    }
    submitContactInquiry(form);
    setSubmitted(true);
    toast.success('Inquiry sent to the Student Affairs team!');
    setForm({
      name: '',
      email: '',
      subject: '',
      category: 'General Inquiry',
      message: '',
    });
    setErrors({});
  };

  return (
    <MainLayout>
      <section className="border-b border-slate-200 bg-gradient-to-r from-primary-50 via-white to-secondary-50 py-12 dark:border-slate-800 dark:from-primary-950/30 dark:via-slate-950 dark:to-secondary-950/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            Support & Inquiries
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            Contact Club Connect
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Questions about starting a new student society, event approvals, or technical support?
            Reach out to our Campus Student Affairs Office.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <div className="card-surface p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Student Affairs Office
            </h2>
            <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-primary-600" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Email</p>
                  <p>studentaffairs@clubconnect.edu</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-primary-600" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Phone</p>
                  <p>+1 (555) 800-1200 (Mon–Fri, 9:00 AM – 5:00 PM)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-primary-600" />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Campus Address</p>
                  <p>Student Union Building, Suite 210, University Central Campus</p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Campus Channels
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['Instagram', 'LinkedIn', 'GitHub Campus', 'Discord Hub'].map((network) => (
                  <a
                    key={network}
                    href="#campus-channels"
                    onClick={(e) => {
                      e.preventDefault();
                      toast.success(`Official ${network} channel: @ClubConnectUniversity`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-primary-300 hover:text-primary-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    {network}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="card-surface p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                Message Received!
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                Thank you for contacting Club Connect. Our Student Affairs coordinator will reply to
                your email within 1–2 business days.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-primary mt-6 text-xs"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Send Us a Message
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Full name"
                    className="input-field"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@university.edu"
                    className="input-field"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-category" className="mb-1.5 block text-sm font-semibold">
                    Topic
                  </label>
                  <select
                    id="contact-category"
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className="input-field"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="New Club Proposal">New Club Proposal</option>
                    <option value="Event Logistics">Event Logistics</option>
                    <option value="Technical Support">Technical Support</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                    placeholder="Brief summary"
                    className="input-field"
                  />
                  {errors.subject && <p className="mt-1 text-xs text-rose-600">{errors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="How can our team help you?"
                  className="input-field"
                />
                {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-primary w-full justify-center py-3">
                <Send className="h-4 w-4" />
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
