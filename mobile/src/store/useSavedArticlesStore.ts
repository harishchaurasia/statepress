import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { ArticleSummary } from '@statepress/shared';
import { asyncZustandStorage } from '../utils/storage';

interface SavedArticlesState {
  saved: Record<string, ArticleSummary>;
  toggleSaved: (article: ArticleSummary) => void;
  isSaved: (id: string) => boolean;
  clearAll: () => void;
}

export const useSavedArticlesStore = create<SavedArticlesState>()(
  persist(
    (set, get) => ({
      saved: {},

      toggleSaved: (article) => {
        set((state) => {
          const next = { ...state.saved };
          if (next[article.id]) {
            delete next[article.id];
          } else {
            next[article.id] = article;
          }
          return { saved: next };
        });
      },

      isSaved: (id) => !!get().saved[id],

      clearAll: () => set({ saved: {} }),
    }),
    {
      name: 'saved-articles',
      storage: createJSONStorage(() => asyncZustandStorage),
    },
  ),
);
