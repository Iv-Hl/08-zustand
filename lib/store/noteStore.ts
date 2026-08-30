import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { NoteTag } from '@/types/note'

interface NoteDraft {
  title: string
  content: string
  tag: NoteTag
}

interface NoteStore {
  draft: NoteDraft
  hasHydrated: boolean
  setDraft: (note: Partial<NoteDraft>) => void
  clearDraft: () => void
  setHasHydrated: (value: boolean) => void
}

const initialDraft: NoteDraft = {
  title: '',
  content: '',
  tag: 'Todo',
}

export const useNoteStore = create<NoteStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      hasHydrated: false,
      setDraft: (note) =>
        set((state) => ({ draft: { ...state.draft, ...note } })),
      clearDraft: () => set({ draft: { ...initialDraft } }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: 'notehub-note-draft',
      partialize: (state) => ({ draft: state.draft }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    },
  ),
)
