import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from './Header';
import { useNoteStore } from '../store/useNoteStore';

describe('Header Component', () => {
  beforeEach(() => {
    // Reset store before each test
    useNoteStore.setState({
      notes: [],
      searchQuery: '',
      showArchived: false
    });
  });

  it('renders correctly with title', () => {
    render(<Header />);
    expect(screen.getByText('Work')).toBeInTheDocument();
  });

  it('updates search query in store when typed', () => {
    render(<Header />);

    const searchInput = screen.getByPlaceholderText('Search task..');
    fireEvent.change(searchInput, { target: { value: 'meeting' } });

    expect(useNoteStore.getState().searchQuery).toBe('meeting');
  });

  it('toggles archive view when archive button is clicked', () => {
    render(<Header />);

    // Initial state
    expect(useNoteStore.getState().showArchived).toBe(false);

    // The archive button has a tooltip, we can try to find it by aria-label or just fallback to querying by role
    const archiveButton = screen.getByLabelText('View Archive');
    fireEvent.click(archiveButton);

    expect(useNoteStore.getState().showArchived).toBe(true);

    // Clicking again should toggle back
    const activeNotesButton = screen.getByLabelText('View Active Notes');
    fireEvent.click(activeNotesButton);

    expect(useNoteStore.getState().showArchived).toBe(false);
  });
});
