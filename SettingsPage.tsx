import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';
import { listen } from '@tauri-apps/api/event';
import { ImportProgress, ImportResult, ImportStage, ImportLogEntry } from '../types';

interface ImportStore {
  stage: ImportStage;
  progress: number;
  total: number;
  message: string;
  result: ImportResult | null;
  isImporting: boolean;
  log: ImportLogEntry[];
  startImport: (path: string, accountId: number, isPdf: boolean) => Promise<void>;
  fetchLog: () => Promise<void>;
  clearResult: () => void;
}

export const useImportStore = create<ImportStore>((set) => ({
  stage: 'Idle',
  progress: 0,
  total: 0,
  message: '',
  result: null,
  isImporting: false,
  log: [],

  startImport: async (path, accountId, isPdf) => {
    set({ isImporting: true, stage: 'SelectingFile', result: null });

    // Listen for progress events
    let unlistenFn: ((() => void) | null) = null;
    listen<ImportProgress>('import::progress', (e) => {
      set({
        stage: e.payload.stage,
        progress: e.payload.processed,
        total: e.payload.total,
        message: e.payload.message,
      });
    }).then((fn) => { unlistenFn = fn; });

    try {
      const result = await (isPdf
        ? invoke<ImportResult>('import_pdf', { path, accountId })
        : invoke<ImportResult>('import_csv', { path, accountId }));
      set({ result, stage: 'Complete', isImporting: false });
    } catch (err) {
      set({ stage: 'Error', message: String(err), isImporting: false });
    } finally {
      if (unlistenFn) (unlistenFn as () => void)();
    }
  },

  fetchLog: async () => {
    const log = await invoke<ImportLogEntry[]>('list_import_log');
    set({ log });
  },

  clearResult: () => set({ result: null, stage: 'Idle' }),
}));
