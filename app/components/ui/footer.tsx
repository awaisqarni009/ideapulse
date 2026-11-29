'use client';

import React from 'react';
import Link from 'next/link';
import { PulseWearLogo } from '@/app/components/ui/logo';
import { useCurrency, CurrencyCode } from '@/lib/store/currency-context';
import { Globe } from 'lucide-react';

export function Footer() {
  const { currency, setCurrency, currenciesList } = useCurrency();

  return (
    <footer className="w-full border-t border-slate-200 bg-gradient-to-b from-slate-100 to-slate-200/80 px-4 py-8 text-slate-600 transition-colors duration-300 dark:border-white/10 dark:from-[#0D1017] dark:to-[#080A0F] dark:text-slate-400 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-5 lg:gap-8">
          {/* Brand Col */}
          <div className="col-span-2">
            <PulseWearLogo size="sm" showTagline={false} />
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-[#8A8F95]">
              500 GSM loopback French terry hoodies &amp; 20,000 mm waterproof tactical shells.
            </p>
          </div>

          {/* Shop Col */}
          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Shop
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              <li>
                <Link href="/category/hoodie" className="transition-colors hover:text-[#FF5A1F]">
                  500 GSM Hoodies
                </Link>
              </li>
              <li>
                <Link href="/category/jacket" className="transition-colors hover:text-[#FF5A1F]">
                  Tactical Jackets
                </Link>
              </li>
              <li>
                <Link
                  href="/category/bestseller"
                  className="transition-colors hover:text-[#FF5A1F]"
                >
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link href="/category/new" className="transition-colors hover:text-[#FF5A1F]">
                  New Drops
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Col */}
          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Support
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              <li>
                <Link href="/checkout" className="transition-colors hover:text-[#FF5A1F]">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-colors hover:text-[#FF5A1F]">
                  FAQ &amp; Sizing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#FF5A1F]">
                  Contact &amp; Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal Col */}
          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Company
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#FF5A1F]">
                  About PulseWear
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="transition-colors hover:text-[#FF5A1F]">
                  Verified Reviews
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="transition-colors hover:text-[#FF5A1F]">
                  How Drops Work
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-[#FF5A1F]">
                  Privacy &amp; Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Bottom Bar: Copyright + Socials + Currency Selector */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-300/70 pt-4 text-xs dark:border-white/10 md:flex-row">
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 md:text-left">
            &copy; {new Date().getFullYear()} PULSEWEAR · Engineered by IdeaPulse Incubator.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5A1F]"
            >
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5A1F]"
            >
              Twitter / X
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FF5A1F]"
            >
              Discord
            </a>

            <div className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2 py-1 dark:border-white/15 dark:bg-[#0a0d14]">
              <Globe className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                aria-label="Select Store Currency"
                className="cursor-pointer bg-transparent text-[11px] font-bold text-slate-900 focus:outline-none dark:text-white"
              >
                {currenciesList.map((c) => (
                  <option
                    key={c.code}
                    value={c.code}
                    className="bg-white text-slate-900 dark:bg-[#12161F] dark:text-white"
                  >
                    {c.flag} {c.code} ({c.symbol.trim()})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
