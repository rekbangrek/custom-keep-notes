import { useState } from 'react';
import { Box, Container } from '@mui/material';
import NoteCard from './NoteCard';
import NoteEditorModal from './NoteEditorModal';
import { useNoteStore } from '../store/useNoteStore';
import type { Note } from '../types';

import { Typography } from '@mui/material';

const NoteGrid = () => {
  const { notes, searchQuery, showArchived } = useNoteStore();
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  // Filter notes based on search query and archive status
  const baseFilteredNotes = notes.filter(
    (note) =>
      note.isArchived === showArchived &&
      (note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (note.content && note.content.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (note.checklistItems && note.checklistItems.some(item => item.text.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      (note.tags && note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))))
  );

  const pinnedNotes = baseFilteredNotes.filter(n => n.isPinned);
  const otherNotes = baseFilteredNotes.filter(n => !n.isPinned);

  const renderNoteList = (notesList: Note[], label?: string) => {
    if (notesList.length === 0) return null;
    return (
      <Box sx={{ mb: 4 }}>
        {label && (
           <Typography variant="overline" sx={{ display: 'block', mb: 2, fontWeight: 700, color: '#666' }}>
             {label}
           </Typography>
        )}
        <Box
          sx={{
            columnCount: { xs: 1, sm: 2 },
            columnGap: '16px',
            '& > *': {
              breakInside: 'avoid',
              marginBottom: '16px',
            },
          }}
        >
          {notesList.map((note) => (
            <Box key={note.id} sx={{ breakInside: 'avoid' }}>
               <NoteCard
                  note={note}
                  onClick={() => setEditingNote(note)}
               />
            </Box>
          ))}
        </Box>
      </Box>
    );
  };

  return (
    <Container maxWidth="sm" sx={{ pb: 8 }}>
      {showArchived && (
         <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: '#333' }}>
           Archive
         </Typography>
      )}

      {pinnedNotes.length > 0 && renderNoteList(pinnedNotes, 'PINNED')}
      {otherNotes.length > 0 && renderNoteList(otherNotes, pinnedNotes.length > 0 ? 'OTHERS' : undefined)}

      {baseFilteredNotes.length === 0 && (
         <Typography sx={{ textAlign: 'center', mt: 8, color: '#666' }}>
            {showArchived ? 'No archived notes.' : 'Notes you add appear here.'}
         </Typography>
      )}

      {/* Editor Modal for editing an existing note */}
      <NoteEditorModal
        open={!!editingNote}
        onClose={() => setEditingNote(null)}
        noteToEdit={editingNote || undefined}
      />
    </Container>
  );
};

export default NoteGrid;