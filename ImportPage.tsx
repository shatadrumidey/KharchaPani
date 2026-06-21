import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';
import { useAppStore } from './useAppStore';

interface SyncStore {
  lastSyncTime: string | null;
  syncToDrive: () => Promise<void>;
  restoreFromDrive: () => Promise<boolean>;
  disconnectDrive: () => Promise<void>;
}

export const useSyncStore = create<SyncStore>((set) => ({
  lastSyncTime: null,

  syncToDrive: async () => {
    useAppStore.getState().setSyncStatus('syncing');
    try {
      await invoke('sync_to_drive');
      useAppStore.getState().setSyncStatus('success');
      const now = new Date().toISOString();
      set({ lastSyncTime: now });
    } catch {
      useAppStore.getState().setSyncStatus('error');
    }
  },

  restoreFromDrive: async () => {
    useAppStore.getState().setSyncStatus('syncing');
    try {
      const restored = await invoke<boolean>('restore_from_drive');
      useAppStore.getState().setSyncStatus('success');
      const now = new Date().toISOString();
      set({ lastSyncTime: now });
      return restored;
    } catch {
      useAppStore.getState().setSyncStatus('error');
      return false;
    }
  },

  disconnectDrive: async () => {
    await invoke('disconnect_google_drive');
  },
}));
