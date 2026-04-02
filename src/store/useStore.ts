import { create } from 'zustand';
import type { ActiveFilter, TopicNode } from '../types';

interface RoadmapStore {
  selectedNode: TopicNode | null;
  setSelectedNode: (node: TopicNode | null) => void;

  activeFilter: ActiveFilter;
  setActiveFilter: (filter: ActiveFilter) => void;

  theme: 'dark' | 'light';
  toggleTheme: () => void;

  highlightedNodeId: string | null;
  setHighlightedNodeId: (id: string | null) => void;
}

export const useStore = create<RoadmapStore>((set) => ({
  selectedNode: null,
  setSelectedNode: (node) => set({ selectedNode: node }),

  activeFilter: 'all',
  setActiveFilter: (filter) => set({ activeFilter: filter }),

  theme: 'dark',
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      return { theme: next };
    }),

  highlightedNodeId: null,
  setHighlightedNodeId: (id) => set({ highlightedNodeId: id }),
}));
