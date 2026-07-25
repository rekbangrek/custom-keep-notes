import { useState } from 'react';
import { Box, Container } from '@mui/material';
import NoteCard from './NoteCard';
import NoteEditorModal from './NoteEditorModal';
import { useNoteStore } from '../store/useNoteStore';
import type { Note } from '../types';

const NoteGrid = () => {
  const { notes, searchQuery } = useNoteStore();
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  // Filter notes based on search query
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Container maxWidth="sm" sx={{ pb: 8 }}>
      {/* CSS Masonry layout for dynamic height cards */}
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
        {filteredNotes.map((note) => (
          <Box key={note.id} sx={{ breakInside: 'avoid' }}>
             <NoteCard
                note={note}
                onClick={() => setEditingNote(note)}
             />
          </Box>
        ))}
      </Box>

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