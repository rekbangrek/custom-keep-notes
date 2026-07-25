export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string; // Used for standard rich text notes
  createdAt: string;
  isPinned: boolean;
  isArchived: boolean;
  color: string;
  tags: string[];
  isChecklist: boolean;
  checklistItems: ChecklistItem[];
  reminderDate?: string | null;
}

export interface NoteStore {
  notes: Note[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showArchived: boolean;
  setShowArchived: (show: boolean) => void;
  addNote: (note: Partial<Omit<Note, 'id' | 'createdAt'>> & { title: string; content: string }) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
}