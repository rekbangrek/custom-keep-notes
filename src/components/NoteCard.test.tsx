import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import NoteCard from './NoteCard';
import type { Note } from '../types';

describe('NoteCard', () => {
  const mockNote: Note = {
    id: '123',
    title: 'Test Title',
    content: 'Test Content for Note',
    createdAt: new Date().toISOString(),
    isPinned: false,
    isArchived: false,
    color: '#ffffff',
    tags: ['tag1', 'tag2'],
    isChecklist: false,
    checklistItems: [],
    reminderDate: null
  };

  const mockOnClick = vi.fn();

  it('renders standard text note correctly', () => {
    render(<NoteCard note={mockNote} onClick={mockOnClick} />);

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Content for Note')).toBeInTheDocument();
    expect(screen.getByText('tag1')).toBeInTheDocument();
    expect(screen.getByText('tag2')).toBeInTheDocument();
  });

  it('calls onClick when card is clicked', () => {
    render(<NoteCard note={mockNote} onClick={mockOnClick} />);

    const card = screen.getByText('Test Title').closest('.MuiCard-root');
    expect(card).toBeInTheDocument();

    if (card) {
       fireEvent.click(card);
    }

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it('renders checklist items when isChecklist is true', () => {
    const checklistNote: Note = {
      ...mockNote,
      isChecklist: true,
      content: '',
      checklistItems: [
        { id: '1', text: 'Buy Milk', completed: false },
        { id: '2', text: 'Buy Eggs', completed: true },
      ]
    };

    render(<NoteCard note={checklistNote} onClick={mockOnClick} />);

    expect(screen.getByText('Buy Milk')).toBeInTheDocument();
    expect(screen.getByText('Buy Eggs')).toBeInTheDocument();
  });

  it('displays pinned and archived icons', () => {
    const pinnedArchivedNote: Note = {
      ...mockNote,
      isPinned: true,
      isArchived: true
    };

    const { container } = render(<NoteCard note={pinnedArchivedNote} onClick={mockOnClick} />);

    // Testing Library usually recommends semantic testing (getByRole, getByLabelText)
    // For SVG icons without explicit labels, checking for element presence via selector is an alternative.
    const svgIcons = container.querySelectorAll('svg');
    // NoteCard renders two SVGs when pinned and archived (PushPin, Archive)
    expect(svgIcons.length).toBeGreaterThanOrEqual(2);
  });
});
