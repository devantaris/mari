import { create } from 'zustand';
import type { Diagnostic } from '../engine';

export type Version = 'V1' | 'V2' | 'V3' | 'V4';
export type ApiStatus = 'checking' | 'connected' | 'disconnected';

export interface HistoryItem {
  id: string;
  timestamp: string;
  amount: number;
  risk: number;
  uncertainty: number;
  version: Version;
  finalBucket: string;
  features: number[];
  novelty: number;
  diagnostic: Diagnostic;
  scenario: string;
}

interface State {
  activeVersion: Version;
  history: HistoryItem[];
  selectedId: string | null;
  apiStatus: ApiStatus;
  setActiveVersion: (version: Version) => void;
  setApiStatus: (status: ApiStatus) => void;
  addHistoryItem: (item: HistoryItem) => void;
  select: (id: string) => void;
  clearHistory: () => void;
}

export const useStore = create<State>((set) => ({
  activeVersion: 'V4',
  history: [],
  selectedId: null,
  apiStatus: 'checking',
  setActiveVersion: (version) => set({ activeVersion: version }),
  setApiStatus: (status) => set({ apiStatus: status }),
  addHistoryItem: (item) => set((s) => ({ history: [item, ...s.history].slice(0, 40), selectedId: item.id })),
  select: (id) => set({ selectedId: id }),
  clearHistory: () => set({ history: [], selectedId: null }),
}));
