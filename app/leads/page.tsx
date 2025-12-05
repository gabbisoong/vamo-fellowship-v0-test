'use client';

import { useState } from 'react';
import { useStore, Lead, LeadStage, RelationshipTag } from '@/store/useStore';
import { format } from 'date-fns';

export default function LeadsPage() {
  const { leads, addLead, updateLead, deleteLead, getSecuredLeadsCount } = useStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    relationship: 'Don\'t know them' as RelationshipTag,
    reason: '',
    stage: 'Set up call' as LeadStage,
  });

  const securedCount = getSecuredLeadsCount();
  const securedLeads = leads.filter((lead) => lead.stage === 'Secured');

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    addLead(newLead);
    setNewLead({
      name: '',
      relationship: 'Don\'t know them',
      reason: '',
      stage: 'Set up call',
    });
    setShowAddForm(false);
  };

  const getStageColor = (stage: LeadStage) => {
    const colors = {
      'Set up call': 'bg-gray-100 text-gray-700',
      'Discovery call': 'bg-blue-100 text-blue-700',
      'Demo': 'bg-purple-100 text-purple-700',
      'Pricing call': 'bg-yellow-100 text-yellow-700',
      'Secured': 'bg-vamo-green text-white',
      'Did not close': 'bg-red-100 text-red-700',
    };
    return colors[stage];
  };

  return (
    <div className="ml-64 mt-[73px] page-container pb-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Leads & Customers</h1>
          <p className="text-gray-600 font-serif italic">
            Your path to 10 paying customers starts here.
          </p>
        </div>

        {/* 10 Customer Slots */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Your 10 Customer Goal</h2>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-3 mb-6">
            {Array.from({ length: 10 }, (_, i) => {
              const customer = securedLeads[i];
              const isSecured = i < securedCount;

              return (
                <div
                  key={i}
                  className={`
                    aspect-square rounded-xl border-2 flex items-center justify-center text-center p-2
                    transition-all duration-500
                    ${
                      isSecured
                        ? 'bg-vamo-green border-vamo-green-dark text-white glow-green animate-bounce'
                        : 'bg-gray-50 border-gray-200 text-gray-400'
                    }
                  `}
                >
                  {isSecured ? (
                    <div>
                      <div className="text-2xl mb-1">✓</div>
                      <div className="text-[8px] leading-tight">{customer?.name.split(' ')[0]}</div>
                    </div>
                  ) : (
                    <div className="text-2xl">{i + 1}</div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit Button */}
          <button
            disabled={securedCount < 10}
            className={`
              w-full py-4 rounded-xl font-bold text-lg transition-all
              ${
                securedCount >= 10
                  ? 'bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white hover:scale-105 cursor-pointer animate-pulse'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {securedCount >= 10
              ? '🎉 SUBMIT TO GET $100K REWARD 🎉'
              : `${securedCount}/10 Customers Secured`}
          </button>
        </div>

        {/* Add Lead Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary"
          >
            {showAddForm ? 'Cancel' : '+ Add New Lead'}
          </button>
        </div>

        {/* Add Lead Form */}
        {showAddForm && (
          <form onSubmit={handleAddLead} className="card mb-6">
            <h3 className="text-lg font-semibold mb-4">Add New Lead</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Relationship</label>
                <select
                  value={newLead.relationship}
                  onChange={(e) => setNewLead({ ...newLead, relationship: e.target.value as RelationshipTag })}
                  className="input"
                >
                  <option>Know them well</option>
                  <option>Talked once</option>
                  <option>Don't know them</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Why are they a potential customer?
              </label>
              <textarea
                value={newLead.reason}
                onChange={(e) => setNewLead({ ...newLead, reason: e.target.value })}
                className="input min-h-[80px]"
                required
              />
            </div>

            <button type="submit" className="btn-success">
              Add Lead
            </button>
          </form>
        )}

        {/* Leads Table */}
        {leads.length === 0 ? (
          <div className="card text-center py-16">
            <div className="text-6xl mb-4">👥</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No leads yet</h3>
            <p className="text-gray-600">Add your first lead to start tracking your pipeline!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className={`
                  card transition-all duration-300
                  ${lead.stage === 'Secured' ? 'bg-vamo-green-light border-vamo-green' : ''}
                `}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{lead.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{lead.reason}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                        {lead.relationship}
                      </span>
                      {lead.securedDate && (
                        <span className="text-xs text-gray-500">
                          Secured on {format(new Date(lead.securedDate), 'MMM d, yyyy')}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => deleteLead(lead.id)}
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {/* Stage Selector */}
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Stage</label>
                  <select
                    value={lead.stage}
                    onChange={(e) => updateLead(lead.id, { stage: e.target.value as LeadStage })}
                    className={`input ${getStageColor(lead.stage)}`}
                  >
                    <option>Set up call</option>
                    <option>Discovery call</option>
                    <option>Demo</option>
                    <option>Pricing call</option>
                    <option>Secured</option>
                    <option>Did not close</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
