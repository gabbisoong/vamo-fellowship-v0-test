'use client';

import { useEffect, useState } from 'react';
import { useStore } from '@/store/useStore';

export default function GlobalCounters() {
  const { startDate, streak, pineapples } = useStore();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const calculateTimeLeft = () => {
      const start = new Date(startDate);
      const end = new Date(start);
      end.setDate(end.getDate() + 100);

      const now = new Date();
      const difference = end.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [startDate, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Countdown Timer */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="text-xs text-gray-500 uppercase">Days</span>
          </div>
          <span className="text-gray-400">:</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="text-xs text-gray-500 uppercase">Hrs</span>
          </div>
          <span className="text-gray-400">:</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="text-xs text-gray-500 uppercase">Min</span>
          </div>
          <span className="text-gray-400">:</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="text-xs text-gray-500 uppercase">Sec</span>
          </div>
        </div>

        {/* Streak and Pineapples */}
        <div className="flex items-center gap-8">
          {/* Streak Counter */}
          <div className="flex items-center gap-3 bg-orange-50 px-4 py-2 rounded-xl">
            <span className="text-2xl">🔥</span>
            <div>
              <div className="text-xs text-gray-500 uppercase">Streak</div>
              <div className="text-lg font-bold text-orange-600">{streak} days</div>
            </div>
          </div>

          {/* Pineapple Counter */}
          <div className="flex items-center gap-3 bg-yellow-50 px-4 py-2 rounded-xl">
            <span className="text-2xl">🍍</span>
            <div>
              <div className="text-xs text-gray-500 uppercase">Pineapples</div>
              <div className="text-lg font-bold text-yellow-600">{pineapples}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
