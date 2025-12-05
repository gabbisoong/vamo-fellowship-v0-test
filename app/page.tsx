'use client';

import { useStore } from '@/store/useStore';
import EvidenceHeatmap from '@/components/EvidenceHeatmap';
import Link from 'next/link';

export default function Home() {
  const { getSecuredLeadsCount } = useStore();
  const securedCount = getSecuredLeadsCount();

  return (
    <div className="ml-64 mt-[73px] page-container">
      {/* Hero Section */}
      <div className="text-center mb-16 pt-12">
        <h1 className="hero-text mb-4">
          <span className="block text-gray-900">100 Days to</span>
          <span
            className="block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent"
            style={{
              WebkitTextStroke: '2px rgba(234, 179, 8, 0.3)',
              paintOrder: 'stroke fill',
            }}
          >
            $100K
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto font-serif italic">
          Get 10 paying customers in 100 days, and unlock the $100K prize.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="card text-center">
          <div className="text-4xl mb-2">🎯</div>
          <div className="text-3xl font-bold text-gray-900">{securedCount}/10</div>
          <div className="text-sm text-gray-500 mt-1">Customers Secured</div>
        </div>

        <Link href="/evidence" className="card text-center hover:scale-105 transition-transform cursor-pointer">
          <div className="text-4xl mb-2">📸</div>
          <div className="text-lg font-semibold text-gray-900">Add Evidence</div>
          <div className="text-sm text-gray-500 mt-1">Keep your streak alive</div>
        </Link>

        <Link href="/leads" className="card text-center hover:scale-105 transition-transform cursor-pointer">
          <div className="text-4xl mb-2">👥</div>
          <div className="text-lg font-semibold text-gray-900">Manage Leads</div>
          <div className="text-sm text-gray-500 mt-1">Track your pipeline</div>
        </Link>
      </div>

      {/* Evidence Heatmap */}
      <EvidenceHeatmap />

      {/* Motivational Section */}
      <div className="mt-12 card bg-gradient-to-br from-vamo-green-light to-white border-vamo-green">
        <div className="text-center py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Every day counts. Every customer matters.
          </h2>
          <p className="text-gray-600 font-serif italic max-w-2xl mx-auto">
            This is your journey from zero to your first 10 customers.
            Document your progress, build in public, and make it happen.
          </p>
        </div>
      </div>
    </div>
  );
}
