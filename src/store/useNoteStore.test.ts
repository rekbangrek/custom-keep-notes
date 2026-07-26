import { describe, it, expect, beforeEach } from 'vitest';
import { useNoteStore } from './useNoteStore';

describe('useNoteStore', () => {
  beforeEach(() => {
    // Reset the store state before each test
    useNoteStore.setState({ notes: [], searchQuery: '', showArchived: false });
  });

  it('should initialize with empty state', () => {
    const state = useNoteStore.getState();
    expect(state.notes).toEqual([]);
    expect(state.searchQuery).toBe('');
    expect(state.showArchived).toBe(false);
  });

  it('should add a note with default fields', () => {
    const store = useNoteStore.getState();
    store.addNote({ title: 'Test Note', content: 'Test Content' });

    const state = useNoteStore.getState();
    expect(state.notes.length).toBe(1);

    const note = state.notes[0];
    expect(note.title).toBe('Test Note');
    expect(note.content).toBe('Test Content');
    expect(note.isPinned).toBe(false);
    expect(note.isArchived).toBe(false);
    expect(note.color).toBe('#ffffff');
    expect(note.id).toBeDefined();
    expect(note.createdAt).toBeDefined();
  });

  it('should update an existing note', () => {
    const store = useNoteStore.getState();
    store.addNote({ title: 'Initial Title', content: 'Initial Content' });
    const noteId = useNoteStore.getState().notes[0].id;

    useNoteStore.getState().updateNote(noteId, { title: 'Updated Title', isPinned: true });

    const updatedState = useNoteStore.getState();
    const updatedNote = updatedState.notes.find(n => n.id === noteId);

    expect(updatedNote?.title).toBe('Updated Title');
    expect(updatedNote?.content).toBe('Initial Content'); // Should remain unchanged
    expect(updatedNote?.isPinned).toBe(true);
  });

  it('should delete a note', () => {
    const store = useNoteStore.getState();
    store.addNote({ title: 'Note 1', content: 'Content 1' });
    store.addNote({ title: 'Note 2', content: 'Content 2' });

    const state = useNoteStore.getState();
    expect(state.notes.length).toBe(2);

    const noteToDelete = state.notes[0].id;
    store.deleteNote(noteToDelete);

    const finalState = useNoteStore.getState();
    expect(finalState.notes.length).toBe(1);
    expect(finalState.notes.find(n => n.id === noteToDelete)).toBeUndefined();
  });

  it('should update search query', () => {
    useNoteStore.getState().setSearchQuery('my search');
    expect(useNoteStore.getState().searchQuery).toBe('my search');
  });

  it('should toggle showArchived state', () => {
    useNoteStore.getState().setShowArchived(true);
    expect(useNoteStore.getState().showArchived).toBe(true);

    useNoteStore.getState().setShowArchived(false);
    expect(useNoteStore.getState().showArchived).toBe(false);
  });
});
