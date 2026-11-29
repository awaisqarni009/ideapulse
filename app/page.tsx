'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { Hero3D } from '@/app/components/home/hero-3d';
import { Catalog } from '@/app/components/store/catalog';
import { QuickViewModal } from '@/app/components/store/quick-view-modal';
import { Reveal } from '@/app/components/motion/reveal';
import { Product } from '@/lib/store/products';

const FabricComparison = dynamic(
  () => import('@/app/components/home/fabric-comparison').then((m) => m.FabricComparison),
  { ssr: false },
);
const ShellStory = dynamic(() => import('@/app/components/motion/shell-story'), { ssr: false });
const ReviewsSection = dynamic(
  () => import('@/app/components/store/reviews-section').then((m) => m.ReviewsSection),
  { ssr: false },
);
const NewsletterSection = dynamic(
  () => import('@/app/components/store/newsletter-section').then((m) => m.NewsletterSection),
  { ssr: false },
);

// export const revalidate = 60; // ISR cache revalidation window per ARCHITECTURE.md §5.5

export default function StoreHomePage() {
  const router = useRouter();
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<Product | null>(null);

  // Check if session has already played the page-load sequence (§6.3)
  useEffect(() => {
    try {
      if (!sessionStorage.getItem('pulsewear_has_loaded_v1')) {
        sessionStorage.setItem('pulsewear_has_loaded_v1', 'true');
      }
    } catch {
      // ignore
    }
  }, []);

  const navigateToCategory = (category: string) => {
    router.push(`/category/${category}`);
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 focus:outline-none dark:bg-[#15181B] dark:text-[#F2F5F7]"
    >
      {/* 3D Streetwear Hero with Layered Typography & Tiered Quick-Nav */}
      <Hero3D onSelectCategory={(cat) => navigateToCategory(cat)} />

      {/* 7.3 Catalog with Filter Bar & Product Cards */}
      <Reveal>
        <Catalog onQuickView={(p) => setActiveQuickViewProduct(p)} />
      </Reveal>

      {/* Educational & Engaging Fabric Architecture Comparison */}
      <Reveal>
        <FabricComparison />
      </Reveal>

      {/* PulseWear in Motion // Brand Cinematic Video Showcase */}
      <Reveal>
        <ShellStory />
      </Reveal>

      {/* 7.6 Reviews Section in --bone Rhythm */}
      <Reveal>
        <ReviewsSection />
      </Reveal>

      {/* 7.7 Newsletter VIP Drop Access */}
      <Reveal>
        <NewsletterSection />
      </Reveal>

      {/* Quick View Spec Modal */}
      <QuickViewModal
        product={activeQuickViewProduct}
        onClose={() => setActiveQuickViewProduct(null)}
      />
    </main>
  );
}
