'use client';

import { useStore } from '@/store/useStore';
import { startOfDay, differenceInDays, format, addDays } from 'date-fns';

export default function EvidenceHeatmap() {
  const { evidence, startDate } = useStore();

  // Calculate evidence counts by day
  const evidenceByDay: { [key: string]: number } = {};
  evidence.forEach((item) => {
    const day = format(new Date(item.date), 'yyyy-MM-dd');
    evidenceByDay[day] = (evidenceByDay[day] || 0) + 1;
  });

  // Generate 100 days grid
  const start = new Date(startDate);
  const days = Array.from({ length: 100 }, (_, i) => {
    const date = addDays(start, i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const count = evidenceByDay[dateStr] || 0;
    const isPast = differenceInDays(new Date(), date) >= 0;

    return {
      date: dateStr,
      count,
      isPast,
    };
  });

  const getColor = (count: number) => {
    if (count === 0) return 'bg-gray-100';
    if (count === 1) return 'bg-vamo-green/30';
    if (count === 2) return 'bg-vamo-green/60';
    return 'bg-vamo-green';
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-6 text-gray-900">Your Progress</h2>
      <div className="grid grid-cols-10 gap-2">
        {days.map((day, index) => (
          <div
            key={index}
            className={`
              aspect-square rounded-lg transition-all duration-200
              ${getColor(day.count)}
              ${day.isPast ? '' : 'opacity-30'}
              hover:scale-110 cursor-pointer
            `}
            title={`${day.date}: ${day.count} evidence${day.count !== 1 ? 's' : ''}`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
        <span>Less</span>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-100 rounded"></div>
          <div className="w-4 h-4 bg-vamo-green/30 rounded"></div>
          <div className="w-4 h-4 bg-vamo-green/60 rounded"></div>
          <div className="w-4 h-4 bg-vamo-green rounded"></div>
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
