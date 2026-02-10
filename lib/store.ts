import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Note {
  id: string;
  title: string;
  content: string;
  type: "text" | "json";
  canvasData?: string; // Base64 encoded canvas image
  createdAt: Date;
  updatedAt: Date;
}

export interface NoteStore {
  notes: Note[];
  activeNoteId: string | null;
  addNote: (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => void;
  updateNote: (
    id: string,
    updates: Partial<Omit<Note, "id" | "createdAt">>,
  ) => void;
  deleteNote: (id: string) => void;
  setActiveNote: (id: string | null) => void;
  getActiveNote: () => Note | undefined;
}

export const useNoteStore = create<NoteStore>()(
  persist(
    (set, get) => ({
      notes: [],
      activeNoteId: null,

      addNote: (noteData) => {
        const newNote: Note = {
          ...noteData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          notes: [newNote, ...state.notes],
          activeNoteId: newNote.id,
        }));
      },

      updateNote: (id, updates) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, ...updates, updatedAt: new Date() }
              : note,
          ),
        }));
      },

      deleteNote: (id) => {
        set((state) => {
          const newNotes = state.notes.filter((note) => note.id !== id);
          return {
            notes: newNotes,
            activeNoteId:
              state.activeNoteId === id
                ? newNotes[0]?.id || null
                : state.activeNoteId,
          };
        });
      },

      setActiveNote: (id) => {
        set({ activeNoteId: id });
      },

      getActiveNote: () => {
        const state = get();
        return state.notes.find((note) => note.id === state.activeNoteId);
      },
    }),
    {
      name: "notepad-storage",
      partialize: (state) => ({
        notes: state.notes,
        activeNoteId: state.activeNoteId,
      }),
    },
  ),
);
