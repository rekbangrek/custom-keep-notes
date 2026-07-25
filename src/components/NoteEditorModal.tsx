import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  IconButton
} from '@mui/material';
import { DeleteOutline as DeleteOutlineIcon } from '@mui/icons-material';
import { useNoteStore } from '../store/useNoteStore';
import type { Note } from '../types';

interface NoteEditorModalProps {
  open: boolean;
  onClose: () => void;
  noteToEdit?: Note;
}

const NoteEditorModal = ({ open, onClose, noteToEdit }: NoteEditorModalProps) => {
  const { addNote, updateNote, deleteNote } = useNoteStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Populate fields if editing
  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [noteToEdit, open]);

  const handleSave = () => {
    // Don't save empty notes
    if (!title.trim() && !content.trim()) {
      onClose();
      return;
    }

    if (noteToEdit) {
      updateNote(noteToEdit.id, { title, content });
    } else {
      addNote({ title, content });
    }
    onClose();
  };

  const handleDelete = () => {
    if (noteToEdit) {
      deleteNote(noteToEdit.id);
    }
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleSave}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        style: {
          padding: 8
        }
      }}
    >
      <DialogContent sx={{ pb: 1 }}>
        <TextField
          autoFocus
          margin="dense"
          placeholder="Title"
          type="text"
          fullWidth
          variant="standard"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          InputProps={{
            disableUnderline: true,
            style: { fontSize: '1.25rem', fontWeight: 700, color: '#333' }
          }}
        />
        <TextField
          margin="dense"
          placeholder="Take a note..."
          type="text"
          fullWidth
          multiline
          minRows={4}
          variant="standard"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          InputProps={{
            disableUnderline: true,
            style: { color: '#5f6368', lineHeight: 1.6 }
          }}
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-between', px: 3, pb: 2 }}>
        <Box>
           {noteToEdit && (
              <IconButton onClick={handleDelete} sx={{ color: '#d32f2f' }}>
                <DeleteOutlineIcon />
              </IconButton>
           )}
        </Box>
        <Button onClick={handleSave} variant="contained" disableElevation>
          {noteToEdit ? 'Save' : 'Add Note'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NoteEditorModal;