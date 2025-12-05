'use client';

import { useState } from 'react';
import { useStore, Evidence, EvidenceType } from '@/store/useStore';
import { format } from 'date-fns';

export default function LibraryPage() {
  const { evidence } = useStore();
  const [filter, setFilter] = useState<EvidenceType | 'all'>('all');

  const filteredEvidence = filter === 'all'
    ? evidence
    : evidence.filter((item) => item.type === filter);

  const getTypeIcon = (type: EvidenceType) => {
    const icons = {
      text: '📝',
      image: '🖼️',
      screenshot: '📸',
      thought: '💭',
      'text-message': '💬',
      link: '🔗',
    };
    return icons[type];
  };

  const getTypeColor = (type: EvidenceType) => {
    const colors = {
      text: 'bg-blue-100 text-blue-700',
      image: 'bg-purple-100 text-purple-700',
      screenshot: 'bg-green-100 text-green-700',
      thought: 'bg-yellow-100 text-yellow-700',
      'text-message': 'bg-pink-100 text-pink-700',
      link: 'bg-indigo-100 text-indigo-700',
    };
    return colors[type];
  };

  return (
    <div className="ml-64 mt-[73px] page-container">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Evidence Library</h1>
          <p className="text-gray-600 font-serif italic">
            Your complete collection of progress and insights.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card text-center">
            <div className="text-2xl font-bold text-gray-900">{evidence.length}</div>
            <div className="text-sm text-gray-500">Total Evidence</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-blue-600">
              {evidence.filter((e) => e.type === 'text').length}
            </div>
            <div className="text-sm text-gray-500">Notes</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-purple-600">
              {evidence.filter((e) => e.type === 'image' || e.type === 'screenshot').length}
            </div>
            <div className="text-sm text-gray-500">Images</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {evidence.filter((e) => e.type === 'thought').length}
            </div>
            <div className="text-sm text-gray-500">Thoughts</div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl font-medium transition-all ${
              filter === 'all'
                ? 'bg-gray-900 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {(['text', 'image', 'screenshot', 'thought', 'text-message', 'link'] as EvidenceType[]).map(
            (type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  filter === type
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {getTypeIcon(type)} {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
              </button>
            )
          )}
        </div>

        {/* Evidence Grid (Pinterest-style) */}
        {filteredEvidence.length === 0 ? (
          <div className="card text-center py-16">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No evidence yet</h3>
            <p className="text-gray-600">Start adding evidence to build your library!</p>
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredEvidence.map((item) => (
              <div
                key={item.id}
                className="card break-inside-avoid hover:scale-105 transition-transform cursor-pointer"
              >
                {/* Type Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                    {getTypeIcon(item.type)} {item.type.replace('-', ' ')}
                  </span>
                  <span className="text-xs text-gray-500">
                    {format(new Date(item.date), 'MMM d, yyyy')}
                  </span>
                </div>

                {/* Title */}
                {item.title && (
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                )}

                {/* Image */}
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title || 'Evidence'}
                    className="w-full rounded-lg mb-3"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}

                {/* Content */}
                <p className="text-gray-700 text-sm whitespace-pre-wrap">{item.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
