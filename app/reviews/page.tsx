'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Star, ShieldCheck, ArrowLeft, CheckCircle2, MessageSquareQuote } from 'lucide-react';
import { PRODUCTS } from '@/lib/store/products';

interface DisplayReview {
  id: string;
  author: string;
  rating: number;
  productTitle: string;
  category: string;
  date: string;
  comment: string;
  fitFeedback: string;
  verified: boolean;
}

const FEATURED_REVIEWS: DisplayReview[] = [
  {
    id: 'feat-1',
    author: 'Malik Z.',
    rating: 5,
    productTitle: 'Shadow Matrix Hoodie',
    category: 'hoodie',
    date: '2 days ago',
    comment:
      'The weight of this hoodie is substantial. 500 GSM loopback cotton maintains an architectural drape wash after wash without sagging at the waist.',
    fitFeedback: 'Oversized',
    verified: true,
  },
  {
    id: 'feat-2',
    author: 'Julian D.',
    rating: 5,
    productTitle: 'Cyber-Spec Modular Jacket',
    category: 'jacket',
    date: '5 days ago',
    comment:
      'Tested through a torrential downpour on my commute. Zero leakage, taped seams held completely, and the Fidlock hardware is quick to engage with gloves on.',
    fitFeedback: 'True to Size',
    verified: true,
  },
  {
    id: 'feat-3',
    author: 'Ayesha K.',
    rating: 5,
    productTitle: 'Sub-Zero Arctic Puffer',
    category: 'jacket',
    date: '1 week ago',
    comment:
      'The thermal baffle insulation keeps warm down to freezing conditions while remaining surprisingly light. The standing storm collar is cut perfectly.',
    fitFeedback: 'True to Size',
    verified: true,
  },
  {
    id: 'feat-4',
    author: 'Marcus V.',
    rating: 5,
    productTitle: 'Retro-Velocity Bomber',
    category: 'jacket',
    date: '2 weeks ago',
    comment:
      'Heavyweight flight satin shell with the bright orange quilted interior. Heavy gauge YKK zippers feel indestructible.',
    fitFeedback: 'Relaxed Fit',
    verified: true,
  },
];

export default function ReviewsPage() {
  const [filterCategory, setFilterCategory] = useState<
    'all' | 'hoodie' | 'jacket' | 'cargo' | 'tee' | 'accessories'
  >('all');

  const allReviews = useMemo(() => {
    const productReviews: DisplayReview[] = PRODUCTS.flatMap((p) =>
      (p.reviews || []).map((r) => ({
        id: `${p.id}-${r.id}`,
        author: r.author,
        rating: r.rating,
        productTitle: p.title,
        category: p.category,
        date: r.date,
        comment: r.comment,
        fitFeedback: r.fitFeedback,
        verified: r.verified,
      })),
    );
    const seen = new Set<string>();
    const combined: DisplayReview[] = [];
    for (const r of [...FEATURED_REVIEWS, ...productReviews]) {
      const key = `${r.author}-${r.productTitle}`;
      if (!seen.has(key)) {
        seen.add(key);
        combined.push(r);
      }
    }
    return combined;
  }, []);

  const filtered = useMemo(() => {
    if (filterCategory === 'all') return allReviews;
    return allReviews.filter((r) => r.category === filterCategory);
  }, [allReviews, filterCategory]);

  const ratingBars = [
    { stars: 5, pct: 94 },
    { stars: 4, pct: 5 },
    { stars: 3, pct: 1 },
    { stars: 2, pct: 0 },
    { stars: 1, pct: 0 },
  ];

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
          <span className="font-semibold text-[var(--text-primary)]">Verified Reviews</span>
        </div>

        {/* Summary Banner */}
        <div className="mb-10 grid grid-cols-1 gap-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-6 sm:p-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--tint-indigo)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--indigo-bright)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>12,000+ Verified Deliveries</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">
              Customer <span className="text-[#FF5A1F]">Reviews</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Unfiltered fit notes, durability tests, and cold-weather performance feedback from
              verified PulseWear owners worldwide.
            </p>

            {/* Filter Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {(['all', 'hoodie', 'jacket'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    filterCategory === cat
                      ? 'bg-[#FF5A1F] text-white'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat === 'all'
                    ? 'All Garments'
                    : cat === 'hoodie'
                      ? '500 GSM Hoodies'
                      : 'Jackets'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 md:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-4xl font-black text-[var(--text-primary)]">4.92</span>
              <span className="text-sm text-[var(--text-muted)]">/ 5.0</span>
            </div>
            <div className="mt-2 flex items-center gap-1 text-[#FF5A1F]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FF5A1F]" />
              ))}
            </div>
            <div className="mt-5 space-y-2">
              {ratingBars.map((b) => (
                <div key={b.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-8 font-mono text-[var(--text-muted)]">{b.stars}★</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--bg-surface-2)]">
                    <div
                      className="h-full rounded-full bg-[#FF5A1F]"
                      style={{ width: `${b.pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right font-mono text-[var(--text-muted)]">
                    {b.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((rev) => (
            <article
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-6 transition-all hover:border-[var(--border-accent)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-[#FF5A1F]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#FF5A1F]" />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{rev.date}</span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <MessageSquareQuote className="h-4 w-4 shrink-0 text-[var(--indigo-bright)]" />
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">
                    {rev.productTitle}
                  </h2>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[var(--text-primary)]">{rev.author}</span>
                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified Buyer
                    </span>
                  )}
                </div>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                  Fit: {rev.fitFeedback}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/category/all"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A1F] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:brightness-110"
          >
            Shop Verified Collection
          </Link>
        </div>
      </div>
    </main>
  );
}
