'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/app/components/ui/toast';
import { GoogleMapEmbed } from '@/app/components/ui/google-map-embed';

export default function ContactPage() {
  const { success } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Sizing & Fit Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    success('Your message has been sent to the PulseWear studio team.', 'Message Received');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--bg-canvas)] px-4 pb-24 pt-8 text-[var(--text-primary)] sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <span>/</span>
          <span className="font-semibold text-[var(--text-primary)]">Contact & Studio</span>
        </div>

        <div className="mb-10">
          <h1 className="font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">
            Contact <span className="text-[#FF5A1F]">PulseWear</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Questions about 500 GSM sizing, express worldwide shipping, or visiting our flagship
            design studio? Reach out directly below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--tint-indigo)] text-[var(--indigo-bright)]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider">Flagship Studio</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    PulseWear Design Lab, Suite 402
                    <br />
                    Gulberg III, Lahore, Pakistan
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--tint-indigo)] text-[var(--indigo-bright)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider">Direct Support</h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    support@pulsewear.studio
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    Typical reply within 4 business hours
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--tint-indigo)] text-[var(--indigo-bright)]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-wider">Studio Hours</h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Mon – Sat: 10:00 AM – 8:00 PM PKT
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-lg font-bold uppercase tracking-wider">Send an Inquiry</h2>
            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />
                <p className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                  Thanks for reaching out!
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Our support team will respond to your email shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-2)]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--indigo-bright)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--indigo-bright)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                    Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--indigo-bright)] focus:outline-none"
                  >
                    <option value="Sizing & Fit Support">Sizing & Fit Support</option>
                    <option value="Order & Shipping Status">Order & Shipping Status</option>
                    <option value="Returns & Exchanges">Returns & Exchanges</option>
                    <option value="Wholesale & Collaborations">Wholesale & Collaborations</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--indigo-bright)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-10">
          <GoogleMapEmbed />
        </div>
      </div>
    </main>
  );
}
