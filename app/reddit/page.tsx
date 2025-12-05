'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';

export default function RedditPage() {
  const { redditPageUnlocked, pineapples, unlockRedditPage } = useStore();
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false);
  const router = useRouter();

  const handleUnlock = () => {
    const success = unlockRedditPage();
    if (success) {
      setShowUnlockAnimation(true);
      setTimeout(() => setShowUnlockAnimation(false), 2000);
    }
  };

  if (!redditPageUnlocked) {
    return (
      <div className="ml-64 mt-[73px] page-container">
        <div className="max-w-4xl mx-auto pt-16">
          <div className="card text-center py-16 relative overflow-hidden">
            {/* Lock Icon */}
            <div className="text-8xl mb-6">🔒</div>

            <h1 className="text-3xl font-bold text-gray-900 mb-3">
              Find Customers on Reddit
            </h1>
            <p className="text-gray-600 font-serif italic mb-8 max-w-xl mx-auto">
              Unlock this page to learn proven strategies for finding your first customers
              in Reddit communities.
            </p>

            {/* Unlock Requirements */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 max-w-md mx-auto mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-4xl">🍍</span>
                <span className="text-3xl font-bold text-yellow-600">30</span>
              </div>
              <p className="text-sm text-gray-700">
                You need 30 pineapples to unlock this page
              </p>
              <div className="mt-4 pt-4 border-t border-yellow-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Your pineapples:</span>
                  <span className="font-bold text-gray-900">{pineapples} 🍍</span>
                </div>
                {pineapples < 30 && (
                  <div className="mt-2 text-xs text-gray-500">
                    Need {30 - pineapples} more pineapples
                  </div>
                )}
              </div>
            </div>

            {/* Unlock Button */}
            <button
              onClick={handleUnlock}
              disabled={pineapples < 30}
              className={`
                px-8 py-4 rounded-xl font-bold text-lg transition-all
                ${
                  pineapples >= 30
                    ? 'bg-vamo-green text-white hover:bg-vamo-green-dark hover:scale-105'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              {pineapples >= 30 ? '🔓 Unlock Page' : '🔒 Not Enough Pineapples'}
            </button>

            {/* How to earn pineapples */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">How to earn pineapples</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl mb-2">📸</div>
                  <div className="font-medium text-gray-900">Add Evidence</div>
                  <div className="text-sm text-gray-600">+2 🍍 per daily commit</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-2xl mb-2">🔥</div>
                  <div className="font-medium text-gray-900">Keep Your Streak</div>
                  <div className="text-sm text-gray-600">Daily commits keep earning</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ml-64 mt-[73px] page-container">
      <div className="max-w-4xl mx-auto">
        {/* Unlock Animation */}
        {showUnlockAnimation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="text-center animate-bounce">
              <div className="text-9xl mb-4">🔓</div>
              <div className="text-3xl font-bold text-white">Page Unlocked!</div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">🔓</span>
            <h1 className="text-4xl font-bold text-gray-900">Find Customers on Reddit</h1>
          </div>
          <p className="text-gray-600 font-serif italic">
            Proven strategies for finding early adopters in Reddit communities.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Why Reddit?
            </h2>
            <p className="text-gray-700 mb-4">
              Reddit is one of the best places to find early adopters and engaged communities.
              People on Reddit are passionate, helpful, and looking for solutions to their problems.
            </p>
            <div className="bg-vamo-green-light rounded-xl p-4">
              <p className="text-gray-900 font-medium">
                💡 Your first customers are already talking about their problems on Reddit.
                Your job is to find them and help.
              </p>
            </div>
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Step-by-Step Strategy
            </h2>
            <ol className="space-y-4">
              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-vamo-green text-white rounded-full flex items-center justify-center font-bold">
                  1
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Find Relevant Subreddits</h3>
                  <p className="text-gray-700 text-sm">
                    Search for communities where your target customers hang out. Use{' '}
                    <code className="bg-gray-100 px-2 py-1 rounded">r/findareddit</code> or search
                    for keywords related to your product.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-vamo-green text-white rounded-full flex items-center justify-center font-bold">
                  2
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Engage First, Don't Pitch</h3>
                  <p className="text-gray-700 text-sm">
                    Spend time genuinely helping people. Answer questions, share insights, and
                    build trust. No spamming!
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-vamo-green text-white rounded-full flex items-center justify-center font-bold">
                  3
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Look for Pain Points</h3>
                  <p className="text-gray-700 text-sm">
                    Search for posts where people complain about problems your product solves.
                    These are warm leads!
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-vamo-green text-white rounded-full flex items-center justify-center font-bold">
                  4
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Share Your Story</h3>
                  <p className="text-gray-700 text-sm">
                    When appropriate, share what you're building and why. Be authentic and
                    transparent about being an early-stage founder.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-vamo-green text-white rounded-full flex items-center justify-center font-bold">
                  5
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">DM Thoughtfully</h3>
                  <p className="text-gray-700 text-sm">
                    If someone expresses interest, send them a thoughtful DM. Offer value first,
                    pitch second.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <div className="card bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-3">🚀 Subreddits to Start With</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-vamo-green">●</span>
                <code className="bg-white px-2 py-1 rounded">r/SideProject</code> - Share your project
              </li>
              <li className="flex items-center gap-2">
                <span className="text-vamo-green">●</span>
                <code className="bg-white px-2 py-1 rounded">r/startups</code> - Startup community
              </li>
              <li className="flex items-center gap-2">
                <span className="text-vamo-green">●</span>
                <code className="bg-white px-2 py-1 rounded">r/entrepreneur</code> - Entrepreneur discussions
              </li>
              <li className="flex items-center gap-2">
                <span className="text-vamo-green">●</span>
                <span className="text-gray-700">+ Industry-specific subreddits for your niche</span>
              </li>
            </ul>
          </div>

          <div className="card bg-yellow-50 border-yellow-200">
            <h3 className="font-semibold text-gray-900 mb-3">⚠️ Rules to Follow</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Read and follow each subreddit's rules</li>
              <li>✓ Be genuine and helpful first</li>
              <li>✓ Don't spam or self-promote excessively</li>
              <li>✓ Disclose that you're the founder when relevant</li>
              <li>✗ Don't be salesy or pushy</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
