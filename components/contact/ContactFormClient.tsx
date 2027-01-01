'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Mail } from 'lucide-react';

export default function ContactFormClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Bug Report / Precision Issue');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const mailtoHref = `mailto:support@calcbucket.com?subject=${encodeURIComponent(
    `[CalcBucket] ${topic}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    try {
      window.location.href = mailtoHref;
    } catch {
      // Static fallback link remains visible below
    }
  };

  return (
    <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-card space-y-6">
      {submitted ? (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-emerald-800 font-semibold">
            <CheckCircle2 className="w-5 h-5" />
            Message ready to send
          </div>
          <p className="text-sm text-emerald-900/80">
            Your default email client should open with your message pre-filled. If it didn&apos;t open automatically, use the button below.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-lg bg-primary-container px-4 py-2 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              Open Email Client
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setMessage('');
              }}
              className="inline-flex items-center rounded-lg border border-outline-variant bg-white px-4 py-2 text-sm font-medium text-on-surface hover:bg-surface-container-low transition-colors"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold text-primary mb-1.5">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-primary mb-1.5">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="alex@university.edu"
                className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-xs font-semibold text-primary mb-1.5">
              Topic
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
            >
              <option>Bug Report / Precision Issue</option>
              <option>Request a New Calculator</option>
              <option>Educational / Institutional Feedback</option>
              <option>Advertising &amp; Partnerships</option>
              <option>General Question</option>
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-primary mb-1.5">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Include the calculator URL and example inputs if reporting a bug..."
              className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <p className="text-xs text-on-surface/60">
              No message data is stored on our servers. Submitting opens your email client with a pre-filled draft to{' '}
              <span className="font-mono text-primary">support@calcbucket.com</span>.
            </p>
            <button
              type="submit"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-container px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity"
            >
              <Send className="w-4 h-4" />
              Prepare Message
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
