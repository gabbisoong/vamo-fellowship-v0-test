import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type EvidenceType = 'text' | 'image' | 'screenshot' | 'thought' | 'text-message' | 'link';

export interface Evidence {
  id: string;
  type: EvidenceType;
  content: string;
  imageUrl?: string;
  date: string;
  title?: string;
}

export type LeadStage = 'Set up call' | 'Discovery call' | 'Demo' | 'Pricing call' | 'Secured' | 'Did not close';
export type RelationshipTag = 'Know them well' | 'Talked once' | "Don't know them";

export interface Lead {
  id: string;
  name: string;
  relationship: RelationshipTag;
  reason: string;
  stage: LeadStage;
  securedDate?: string;
}

interface StoreState {
  // Challenge state
  startDate: string;
  pineapples: number;
  streak: number;
  lastCommitDate: string | null;
  redditPageUnlocked: boolean;

  // Evidence
  evidence: Evidence[];

  // Leads/CRM
  leads: Lead[];

  // Actions
  addPineapples: (amount: number) => void;
  spendPineapples: (amount: number) => boolean;
  unlockRedditPage: () => boolean;
  addEvidence: (evidence: Omit<Evidence, 'id' | 'date'>) => void;
  updateStreak: () => void;
  addLead: (lead: Omit<Lead, 'id'>) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  getSecuredLeadsCount: () => number;
  resetChallenge: () => void;
}

const REDDIT_PAGE_COST = 30;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      startDate: new Date().toISOString(),
      pineapples: 0,
      streak: 0,
      lastCommitDate: null,
      redditPageUnlocked: false,
      evidence: [],
      leads: [],

      // Actions
      addPineapples: (amount) =>
        set((state) => ({ pineapples: state.pineapples + amount })),

      spendPineapples: (amount) => {
        const state = get();
        if (state.pineapples >= amount) {
          set({ pineapples: state.pineapples - amount });
          return true;
        }
        return false;
      },

      unlockRedditPage: () => {
        const state = get();
        if (state.spendPineapples(REDDIT_PAGE_COST)) {
          set({ redditPageUnlocked: true });
          return true;
        }
        return false;
      },

      addEvidence: (evidence) => {
        const newEvidence: Evidence = {
          ...evidence,
          id: Date.now().toString(),
          date: new Date().toISOString(),
        };

        set((state) => ({
          evidence: [newEvidence, ...state.evidence],
        }));

        // Update streak when evidence is added
        get().updateStreak();
      },

      updateStreak: () => {
        const state = get();
        const today = new Date().toDateString();
        const lastCommit = state.lastCommitDate ? new Date(state.lastCommitDate).toDateString() : null;

        if (lastCommit === today) {
          // Already committed today
          return;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        if (lastCommit === yesterdayStr || !lastCommit) {
          // Continue streak
          set((state) => ({
            streak: state.streak + 1,
            pineapples: state.pineapples + 2, // +2 pineapples for daily commit
            lastCommitDate: new Date().toISOString(),
          }));
        } else {
          // Streak broken, reset to 1
          set({
            streak: 1,
            pineapples: state.pineapples + 2,
            lastCommitDate: new Date().toISOString(),
          });
        }
      },

      addLead: (lead) =>
        set((state) => ({
          leads: [
            ...state.leads,
            {
              ...lead,
              id: Date.now().toString(),
            },
          ],
        })),

      updateLead: (id, updates) =>
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === id
              ? {
                  ...lead,
                  ...updates,
                  securedDate: updates.stage === 'Secured' ? new Date().toISOString() : lead.securedDate,
                }
              : lead
          ),
        })),

      deleteLead: (id) =>
        set((state) => ({
          leads: state.leads.filter((lead) => lead.id !== id),
        })),

      getSecuredLeadsCount: () => {
        return get().leads.filter((lead) => lead.stage === 'Secured').length;
      },

      resetChallenge: () =>
        set({
          startDate: new Date().toISOString(),
          pineapples: 0,
          streak: 0,
          lastCommitDate: null,
          redditPageUnlocked: false,
          evidence: [],
          leads: [],
        }),
    }),
    {
      name: 'vamo-storage',
    }
  )
);
