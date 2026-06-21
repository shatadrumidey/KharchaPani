import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';

interface AppStore {
  isUnlocked: boolean;
  theme: 'dark' | 'light' | 'system';
  syncStatus: 'idle' | 'syncing' | 'error' | 'success';
  biometricAvailable: boolean;
  isFirstLaunch: boolean;
  setUnlocked: (v: boolean) => void;
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
  setSyncStatus: (s: 'idle' | 'syncing' | 'error' | 'success') => void;
  initialize: () => Promise<void>;
  unlock: (password: string) => Promise<boolean>;
  biometricUnlock: () => Promise<boolean>;
  lock: () => Promise<void>;
  changePassword: (oldPw: string, newPw: string) => Promise<void>;
  initDb: (password: string) => Promise<void>;
}

export const useAppStore = create<AppStore>((set) => ({
  isUnlocked: false,
  theme: 'light',
  syncStatus: 'idle',
  biometricAvailable: false,
  isFirstLaunch: false,

  setUnlocked: (v) => set({ isUnlocked: v }),
  setTheme: (theme) => {
    // Sync the data-theme attribute on <html> so CSS selectors work
    const effectiveTheme = theme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
      : theme;
    document.documentElement.setAttribute('data-theme', effectiveTheme);
    set({ theme });
  },
  setSyncStatus: (s) => set({ syncStatus: s }),

  initialize: async () => {
    try {
      const [isFirst, bioAvail] = await Promise.all([
        invoke<boolean>('is_first_launch').catch(() => false),
        invoke<boolean>('check_biometric_available').catch(() => false),
      ]);
      set({ isFirstLaunch: isFirst, biometricAvailable: bioAvail });
    } catch {
      // Ignore errors during initialization
    }
  },

  unlock: async (password: string) => {
    const success = await invoke<boolean>('unlock', { password });
    if (success) set({ isUnlocked: true });
    return success;
  },

  biometricUnlock: async () => {
    const success = await invoke<boolean>('biometric_unlock');
    if (success) set({ isUnlocked: true });
    return success;
  },

  lock: async () => {
    await invoke('lock_app');
    set({ isUnlocked: false });
  },

  changePassword: async (oldPw, newPw) => {
    await invoke('change_password', { oldPassword: oldPw, newPassword: newPw });
  },

  initDb: async (password: string) => {
    await invoke('initialize_db', { password });
    set({ isFirstLaunch: false });
  },
}));
