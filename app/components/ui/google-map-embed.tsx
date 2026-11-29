'use client';

import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

interface GoogleMapEmbedProps {
  title?: string;
  address?: string;
  query?: string;
  heightClass?: string;
}

export function GoogleMapEmbed({
  title = 'PulseWear Flagship Design Studio',
  address = 'Suite 402, MM Alam Road, Gulberg III, Lahore, Pakistan',
  query = 'MM Alam Road Gulberg III Lahore Pakistan',
  heightClass = 'h-72 sm:h-80 lg:h-96',
}: GoogleMapEmbedProps) {
  const encodedQuery = encodeURIComponent(query);
  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  const externalUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  return (
    <section
      aria-label="Flagship Studio Location Map"
      className="overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface-1)] shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--tint-indigo)] text-[var(--indigo-bright)]">
            <MapPin className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              {title}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">{address}</p>
          </div>
        </div>

        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className={`relative w-full bg-[var(--bg-surface-2)] ${heightClass}`}>
        <iframe
          title={title}
          src={embedUrl}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
