import { create } from 'zustand';
import { invoke } from '@tauri-apps/api/core';
import { Tag } from '../types';

interface TagStore {
  tags: Tag[];
  isLoading: boolean;
  fetchTags: () => Promise<void>;
  createTag: (name: string, colorHex: string, icon?: string, priority?: number) => Promise<number>;
  createEventTag: (
    name: string,
    startDate: string,
    endDate: string,
    colorHex: string,
    icon?: string,
    priority?: number,
  ) => Promise<void>;
  deleteTag: (id: number) => Promise<void>;
  updateTagPriority: (id: number, priority: number) => Promise<void>;
}

export const useTagStore = create<TagStore>((set, get) => ({
  tags: [],
  isLoading: false,

  fetchTags: async () => {
    set({ isLoading: true });
    try {
      const tags = await invoke<Tag[]>('list_tags');
      set({ tags });
    } finally {
      set({ isLoading: false });
    }
  },

  createTag: async (name, colorHex, icon, priority) => {
    const id = await invoke<number>('create_tag', {
      name,
      colorHex,
      icon: icon ?? null,
      priority: priority ?? 0,
    });
    await get().fetchTags();
    return id;
  },

  createEventTag: async (name, startDate, endDate, colorHex, icon, priority) => {
    await invoke('create_event_tag', {
      name,
      startDate,
      endDate,
      colorHex,
      icon: icon ?? null,
      priority: priority ?? null,
    });
    await get().fetchTags();
  },

  deleteTag: async (id) => {
    await invoke('delete_tag', { id });
    await get().fetchTags();
  },

  updateTagPriority: async (id, priority) => {
    await invoke('update_tag_priority', { id, priority });
    await get().fetchTags();
  },
}));
