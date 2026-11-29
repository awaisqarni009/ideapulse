'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';

export function SocialComingSoonButtons() {
  const [comingSoonProvider, setComingSoonProvider] = useState<'Google' | 'Facebook' | null>(null);

  useEffect(() => {
    if (!comingSoonProvider) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComingSoonProvider(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [comingSoonProvider]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setComingSoonProvider('Google')}
          className="flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-white/[0.04] py-2.5 text-xs font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98]"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
            />
            <path
              fill="#FBBC05"
              d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 6.3 10.1 6.3z"
            />
          </svg>
          <span>Google</span>
        </button>

        <button
          type="button"
          onClick={() => setComingSoonProvider('Facebook')}
          className="flex items-center justify-center gap-2 rounded-sm border border-white/15 bg-white/[0.04] py-2.5 text-xs font-semibold text-white transition-all hover:border-white/30 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.98]"
        >
          <svg className="h-4 w-4 fill-[#1877F2]" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          <span>Facebook</span>
        </button>
      </div>

      {/* Coming Soon Modal Popup */}
      {comingSoonProvider && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="social-coming-soon-title"
          onClick={() => setComingSoonProvider(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-in fade-in zoom-in-95 relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-900 shadow-2xl duration-150 dark:border-white/15 dark:bg-[#15181B] dark:text-white"
          >
            <button
              type="button"
              onClick={() => setComingSoonProvider(null)}
              aria-label="Close popup"
              className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-6 w-6" />
            </div>

            <h3 id="social-coming-soon-title" className="mt-4 font-display text-lg font-extrabold">
              {comingSoonProvider} Sign-In
            </h3>

            <p className="mt-2 text-sm font-semibold text-[#FF5A1F]">
              Feature coming soon, stay tuned!
            </p>

            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Direct {comingSoonProvider} authentication is launching soon. Please use email and
              password sign-in in the meantime.
            </p>

            <button
              type="button"
              onClick={() => setComingSoonProvider(null)}
              className="mt-5 w-full rounded-xl bg-[#FF5A1F] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:brightness-110 active:scale-[0.98]"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
