import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { NoteStore } from '../types';

export const useNoteStore = create<NoteStore>()(
  persist(
    (set) => ({
      notes: [],
      searchQuery: '',
      showArchived: false,

      setSearchQuery: (query) => set({ searchQuery: query }),
      setShowArchived: (show) => set({ showArchived: show }),

      addNote: (note) =>
        set((state) => ({
          notes: [
            {
              isPinned: false,
              isArchived: false,
              color: '#ffffff',
              tags: [],
              isChecklist: false,
              checklistItems: [],
              ...note,
              id: uuidv4(),
              createdAt: new Date().toISOString(),
            },
            ...state.notes,
          ],
        })),

      updateNote: (id, updatedNote) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, ...updatedNote } : note
          ),
        })),

      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),
    }),
    {
      name: 'keep-notes-storage',
    }
  )
);