'use client';

import { useState } from 'react';
import { useStore, EvidenceType } from '@/store/useStore';

export default function EvidencePage() {
  const { addEvidence, streak } = useStore();
  const [selectedType, setSelectedType] = useState<EvidenceType>('text');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const evidenceTypes: { value: EvidenceType; label: string; icon: string }[] = [
    { value: 'text', label: 'Note', icon: '📝' },
    { value: 'image', label: 'Image', icon: '🖼️' },
    { value: 'screenshot', label: 'Screenshot', icon: '📸' },
    { value: 'thought', label: 'Shower Thought', icon: '💭' },
    { value: 'text-message', label: 'Text Message', icon: '💬' },
    { value: 'link', label: 'Link/Article', icon: '🔗' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) return;

    addEvidence({
      type: selectedType,
      content,
      title: title || undefined,
      imageUrl: imageUrl || undefined,
    });

    // Show success message
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    // Reset form
    setTitle('');
    setContent('');
    setImageUrl('');
  };

  return (
    <div className="ml-64 mt-[73px] page-container">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Daily Evidence</h1>
          <p className="text-gray-600 font-serif italic">
            Document your journey. Every piece of evidence keeps your streak alive and earns you 🍍 pineapples.
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 card bg-vamo-green text-white animate-bounce">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎉</span>
              <div>
                <div className="font-bold">Evidence added!</div>
                <div className="text-sm opacity-90">+2 🍍 pineapples • {streak} day streak</div>
              </div>
            </div>
          </div>
        )}

        {/* Upload Form */}
        <form onSubmit={handleSubmit} className="card">
          {/* Evidence Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              What kind of evidence are you adding?
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {evidenceTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setSelectedType(type.value)}
                  className={`
                    p-4 rounded-xl border-2 transition-all duration-200
                    ${
                      selectedType === type.value
                        ? 'border-vamo-green bg-vamo-green-light'
                        : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  <div className="text-2xl mb-1">{type.icon}</div>
                  <div className="text-sm font-medium">{type.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Title (Optional) */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title (optional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              placeholder="Give it a memorable title..."
            />
          </div>

          {/* Image URL (for image types) */}
          {(selectedType === 'image' || selectedType === 'screenshot') && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image URL
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="input"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          )}

          {/* Content */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {selectedType === 'link' ? 'URL or Content' : 'Content'}
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="input min-h-[150px] resize-y"
              placeholder={
                selectedType === 'thought'
                  ? 'That brilliant idea you had in the shower...'
                  : selectedType === 'text-message'
                  ? 'What did they say? Copy the message here...'
                  : selectedType === 'link'
                  ? 'Paste the link or describe what you learned...'
                  : 'Write about your progress today...'
              }
              required
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-success w-full">
            Add Evidence & Keep Streak Alive 🔥
          </button>
        </form>

        {/* Email Inbox Info */}
        <div className="mt-8 card bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-gray-900 mb-2">
            📧 Email your evidence
          </h3>
          <p className="text-sm text-gray-600">
            You can also send evidence directly to:{' '}
            <code className="bg-white px-2 py-1 rounded text-blue-600">
              attachments@vamo.com
            </code>
          </p>
          <p className="text-xs text-gray-500 mt-2">
            (Backend integration coming soon)
          </p>
        </div>
      </div>
    </div>
  );
}
