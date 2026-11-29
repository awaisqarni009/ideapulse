'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
  href?: string;
}

export function PulseWearLogo({
  size = 'md',
  showTagline = true,
  className = '',
  href = '/',
}: LogoProps) {
  const iconSizes = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const content = (
    <div className={`group flex select-none items-center gap-3 ${className}`}>
      {/* Modern High-End Logo Emblem (Adapts between Bright & Dark Mode) */}
      <div
        className={`relative flex ${iconSizes[size]} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-indigo-50 shadow-md shadow-indigo-500/10 transition-all duration-300 group-hover:scale-105 group-hover:border-indigo-400 dark:border-indigo-500/30 dark:bg-[#07090e] dark:from-[#07090e] dark:via-[#07090e] dark:to-[#07090e] dark:shadow-indigo-500/20 dark:group-hover:shadow-indigo-500/40`}
      >
        {/* Bright Mode Crisp Architectural Monogram */}
        <svg
          viewBox="0 0 40 40"
          className="h-full w-full p-1.5 transition-transform duration-500 group-hover:scale-110 dark:hidden"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pw-light-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#0891B2" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="8"
            fill="none"
            stroke="url(#pw-light-grad)"
            strokeWidth="1.5"
            strokeOpacity="0.35"
          />
          <text
            x="50%"
            y="54%"
            dominantBaseline="middle"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="15"
            fontWeight="900"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-0.5"
          >
            PW
          </text>
        </svg>

        {/* Dark Mode Emblem */}
        <img
          src="/images/pulsewear-logo.jpg"
          alt="PulseWear Logo"
          className="hidden h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 dark:block"
        />

        {/* Ambient Specular Highlight */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-white/10" />

        {/* Active Pulse Status Beacon */}
        <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-500" />
        </span>
      </div>

      {/* Typography Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-display font-black tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-slate-100 ${textSizes[size]}`}
          >
            PULSE
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400">
              WEAR
            </span>
          </span>
          <span className="rounded-full border border-indigo-500/20 bg-indigo-50 px-2 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300">
            DROP 26
          </span>
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
