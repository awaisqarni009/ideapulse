'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  PRODUCTS,
  CATEGORIES,
  Product,
  ProductCategory,
  getStoredCategories,
} from '@/lib/store/products';
import { ProductCard } from '@/app/components/store/product-card';
import { QuickViewModal } from '@/app/components/store/quick-view-modal';
import { springHeavy, ease } from '@/lib/motion';

export default function CategoryPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? decodeURIComponent(params.slug) : 'all';

  const [categories, setCategories] = useState<ProductCategory[]>(CATEGORIES);
  const [allProducts, setAllProducts] = useState<Product[]>(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under100' | '100to160' | 'over160'>(
    'all',
  );
  const [sortBy, setSortBy] = useState<'featured' | 'priceAsc' | 'priceDesc' | 'rating'>(
    'featured',
  );
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<Product | null>(null);

  // Sync custom categories
  useEffect(() => {
    const updateCats = () => {
      setCategories(getStoredCategories().filter((c) => c.status !== 'hidden'));
    };
    updateCats();
    window.addEventListener('pulsewear-categories-updated', updateCats);
    window.addEventListener('storage', updateCats);
    return () => {
      window.removeEventListener('pulsewear-categories-updated', updateCats);
      window.removeEventListener('storage', updateCats);
    };
  }, []);

  // Sync custom products added via Admin panel
  useEffect(() => {
    try {
      const custom = localStorage.getItem('pulsewear_custom_products');
      if (custom) {
        const parsed: Product[] = JSON.parse(custom);
        const customIds = new Set(parsed.map((p) => p.id));
        const filteredDefault = PRODUCTS.filter((p) => !customIds.has(p.id));
        setAllProducts([...parsed, ...filteredDefault]);
      }
    } catch {
      // ignore
    }
  }, []);

  const activeCategoryObj = useMemo(() => {
    return (
      categories.find((c) => c.id === slug) || {
        id: slug,
        label: slug === 'all' ? 'All Collections' : slug.charAt(0).toUpperCase() + slug.slice(1),
        description: 'Engineered 500 GSM French terry and 20,000 mm tactical outerwear.',
        badge: 'Drop 26',
      }
    );
  }, [categories, slug]);

  const filteredProducts = useMemo(() => {
    return allProducts
      .filter((item) => {
        if (slug === 'hoodie' && item.category !== 'hoodie') return false;
        if (slug === 'jacket' && item.category !== 'jacket') return false;
        if (slug === 'bestseller' && item.badge !== 'Bestseller') return false;
        if (slug === 'new' && item.badge !== 'New drop') return false;
        if (
          slug !== 'all' &&
          slug !== 'hoodie' &&
          slug !== 'jacket' &&
          slug !== 'bestseller' &&
          slug !== 'new'
        ) {
          const cat = item.category as string;
          const sub = item.subcategory as string;
          if (cat !== slug && sub !== slug && (item as any).categoryId !== slug) {
            return false;
          }
        }

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const match =
            item.title.toLowerCase().includes(q) ||
            item.subtitle.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q);
          if (!match) return false;
        }

        if (priceFilter === 'under100' && item.price >= 100) return false;
        if (priceFilter === '100to160' && (item.price < 100 || item.price > 160)) return false;
        if (priceFilter === 'over160' && item.price <= 160) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'priceAsc') return a.price - b.price;
        if (sortBy === 'priceDesc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [allProducts, slug, searchQuery, priceFilter, sortBy]);

  return (
    <main
      id="main-content"
      className="min-h-screen bg-[var(--bg-canvas)] px-4 pb-24 pt-8 text-[var(--text-primary)] sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-7xl">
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
          <span className="font-semibold text-[var(--text-primary)]">
            {activeCategoryObj.label}
          </span>
        </div>

        {/* Category Hero Header */}
        <div className="mb-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--tint-indigo)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--indigo-bright)]">
                <Sparkles className="h-3 w-3" />
                <span>{activeCategoryObj.badge || 'Drop 26 Collection'}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-black uppercase tracking-tight sm:text-5xl">
                {activeCategoryObj.label}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeCategoryObj.description ||
                  'Heavyweight technical streetwear crafted for endurance, warmth, and architectural silhouette.'}
              </p>
            </div>
            <div className="text-left md:text-right">
              <span className="font-mono text-2xl font-bold tabular-nums text-[var(--cyan-bright)]">
                {filteredProducts.length}
              </span>
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                {filteredProducts.length === 1 ? 'Piece Available' : 'Pieces Available'}
              </p>
            </div>
          </div>

          {/* Category Switcher Links (Navigates between dedicated category pages) */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-6">
            {categories.map((cat) => {
              const isActive = slug === cat.id;
              return (
                <Link
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#FF5A1F] text-white shadow-md shadow-[#FF5A1F]/25'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Search, Price & Sort Controls */}
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-1)] p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder={`Search in ${activeCategoryObj.label}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 pl-9 pr-3 text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--indigo-bright)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Filter:</span>
            </div>
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as any)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
              aria-label="Filter by price"
            >
              <option value="all">All Prices</option>
              <option value="under100">Under $100</option>
              <option value="100to160">$100 – $160</option>
              <option value="over160">$160+</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] focus:outline-none"
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ ...springHeavy, delay: Math.min(index * 0.04, 0.25) }}
                >
                  <ProductCard product={product} onQuickView={setActiveQuickViewProduct} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: ease.drape }}
            className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface-1)] py-20 text-center"
          >
            <p className="text-base font-semibold text-[var(--text-primary)]">
              No pieces found in &quot;{activeCategoryObj.label}&quot; matching your filters.
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Try clearing your search or explore the full Drop 26 lineup.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearchQuery('');
                  setPriceFilter('all');
                }}
                className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold hover:bg-[var(--bg-surface-2)]"
              >
                Reset Filters
              </button>
              <Link
                href="/category/all"
                className="rounded-lg bg-[#FF5A1F] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
              >
                View All Products
              </Link>
            </div>
          </motion.div>
        )}
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={activeQuickViewProduct}
        onClose={() => setActiveQuickViewProduct(null)}
      />
    </main>
  );
}
