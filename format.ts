import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';
import {
  TransactionRow,
  TransactionDetail,
  TransactionFilters,
  PaginatedResult,
} from '../types';

const PAGE_SIZE = 50;

interface TransactionStore {
  transactions: TransactionRow[];
  detail: TransactionDetail | null;
  filters: TransactionFilters;
  isLoading: boolean;
  totalCount: number;
  page: number;
  selectedIds: Set<number>;
  setFilters: (f: Partial<TransactionFilters>) => void;
  resetFilters: () => void;
  fetchTransactions: (page?: number) => Promise<void>;
  fetchTransactionDetail: (id: number) => Promise<void>;
  tagTransactions: (tagId: number) => Promise<void>;
  untagTransactions: (tagId: number) => Promise<void>;
  toggleSelect: (id: number) => void;
  clearSelection: () => void;
  selectAll: () => void;
}

export const useTransactionStore = create<TransactionStore>((set, get) => ({
  transactions: [],
  detail: null,
  filters: {},
  isLoading: false,
  totalCount: 0,
  page: 0,
  selectedIds: new Set(),

  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f }, page: 0 })),
  resetFilters: () => set({ filters: {}, page: 0 }),

  fetchTransactions: async (page) => {
    const p = page ?? get().page;
    set({ isLoading: true, page: p });
    try {
      const result = await invoke<PaginatedResult>('get_transactions', {
        filters: get().filters,
        limit: PAGE_SIZE,
        offset: p * PAGE_SIZE,
      });
      set({ transactions: result.items, totalCount: result.total_count });
    } finally {
      set({ isLoading: false });
    }
  },

  fetchTransactionDetail: async (id) => {
    const detail = await invoke<TransactionDetail>('get_transaction_detail', { id });
    set({ detail });
  },

  tagTransactions: async (tagId) => {
    const ids = Array.from(get().selectedIds);
    if (!ids.length) return;
    await invoke('tag_transactions', { txnIds: ids, tagId });
    set({ selectedIds: new Set() });
    await get().fetchTransactions(get().page);
  },

  untagTransactions: async (tagId) => {
    const ids = Array.from(get().selectedIds);
    if (!ids.length) return;
    await invoke('untag_transactions', { txnIds: ids, tagId });
    set({ selectedIds: new Set() });
    await get().fetchTransactions(get().page);
  },

  toggleSelect: (id) =>
    set((s) => {
      const next = new Set(s.selectedIds);
      next.has(id) ? next.delete(id) : next.add(id);
      return { selectedIds: next };
    }),

  clearSelection: () => set({ selectedIds: new Set() }),

  selectAll: () =>
    set((s) => ({ selectedIds: new Set(s.transactions.map((t) => t.id)) })),
}));
