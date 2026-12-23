import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaCopy, FaCheck } from 'react-icons/fa';
import { contactLinks } from '../data/siteData';

const initialForm = { name: '', email: '', subject: '', message: '' };

function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ message: '', type: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');

  const emailAddress =
    contactLinks.find((item) => item.label === 'Email')?.value.replace('mailto:', '') ||
    'shivapradeepnadikudi@gmail.com';
  const linkedInUrl = contactLinks.find((item) => item.label === 'LinkedIn')?.value || '#';
  const githubUrl = contactLinks.find((item) => item.label === 'GitHub')?.value || '#';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ message: '', type: '' });

    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus({ message: 'Please complete all fields before sending.', type: 'error' });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Unable to send message.');
      setStatus({ message: 'Message sent successfully. I will respond shortly.', type: 'success' });
      setForm(initialForm);
    } catch (error) {
      setStatus({ message: error.message || 'There was an issue submitting the form.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus('Copied');
      setTimeout(() => setCopyStatus(''), 2500);
    } catch {
      setCopyStatus('Copy failed');
    }
  };

  return (
    <div className="pb-10 pt-6 sm:pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="border-b border-[#E5E7EB] pb-5"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#C66A3D]">Contact</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
            Get in touch
          </h1>
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-3.5">
            <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-card">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#C66A3D]">
                    <FaEnvelope className="text-sm" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
                      Email
                    </p>
                    <a
                      href={`mailto:${emailAddress}`}
                      className="block truncate text-sm font-medium text-[#171717] transition hover:text-[#C66A3D]"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#171717] transition hover:border-[#171717]"
                >
                  {copyStatus === 'Copied' ? <FaCheck className="text-emerald-600" /> : <FaCopy />}
                  {copyStatus || 'Copy'}
                </button>
              </div>
            </div>

            <a
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-card transition hover:border-[#171717]/40"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#C66A3D]">
                <FaLinkedin className="text-sm" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
                  LinkedIn
                </p>
                <p className="truncate text-sm font-medium text-[#171717]">
                  linkedin.com/in/nadikudi-shiva-pradeep-42734a320
                </p>
              </div>
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-card transition hover:border-[#171717]/40"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#C66A3D]">
                <FaGithub className="text-sm" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
                  GitHub
                </p>
                <p className="truncate text-sm font-medium text-[#171717]">github.com/shiva12pra</p>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-4 shadow-card">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] text-[#C66A3D]">
                <FaMapMarkerAlt className="text-sm" />
              </span>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#737373]">
                  Location
                </p>
                <p className="text-sm font-medium text-[#171717]">Hyderabad, India</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-6 shadow-card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-[#171717]">Name</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#171717] outline-none transition focus:border-[#C66A3D] focus:ring-1 focus:ring-[#C66A3D]"
                    placeholder="Your name"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium text-[#171717]">Email</span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#171717] outline-none transition focus:border-[#C66A3D] focus:ring-1 focus:ring-[#C66A3D]"
                    placeholder="name@example.com"
                    required
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-medium text-[#171717]">Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#171717] outline-none transition focus:border-[#C66A3D] focus:ring-1 focus:ring-[#C66A3D]"
                  placeholder="Subject"
                  required
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[#171717]">Message</span>
                <textarea
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1.5 w-full rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#171717] outline-none transition focus:border-[#C66A3D] focus:ring-1 focus:ring-[#C66A3D]"
                  placeholder="Write your message..."
                  required
                />
              </label>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {status.message ? (
                  <p
                    role="status"
                    className={`text-sm ${
                      status.type === 'success' ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {status.message}
                  </p>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center rounded-lg bg-[#171717] px-6 py-2.5 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#C66A3D] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
