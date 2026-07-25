import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  IconButton,
  Tooltip,
  Popover,
  Checkbox,
  Chip
} from '@mui/material';
import {
  DeleteOutline as DeleteOutlineIcon,
  PushPinOutlined as PushPinIcon,
  PushPin as PushPinFilledIcon,
  ArchiveOutlined as ArchiveIcon,
  PaletteOutlined as PaletteIcon,
  Checklist as ChecklistIcon,
  LabelOutlined as LabelIcon,
  NotificationsNone as NotificationsIcon
} from '@mui/icons-material';
import { useNoteStore } from '../store/useNoteStore';
import type { Note, ChecklistItem } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface NoteEditorModalProps {
  open: boolean;
  onClose: () => void;
  noteToEdit?: Note;
}

const COLORS = ['#ffffff', '#f28b82', '#fbbc04', '#fff475', '#ccff90', '#a7ffeb', '#cbf0f8', '#aecbfa', '#d7aefb'];

const NoteEditorModal = ({ open, onClose, noteToEdit }: NoteEditorModalProps) => {
  const { addNote, updateNote, deleteNote } = useNoteStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [isArchived, setIsArchived] = useState(false);
  const [color, setColor] = useState('#ffffff');
  const [isChecklist, setIsChecklist] = useState(false);
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [showTagInput, setShowTagInput] = useState(false);
  const [reminderDate, setReminderDate] = useState<string | null>(null);

  const [colorAnchorEl, setColorAnchorEl] = useState<HTMLButtonElement | null>(null);

  // Populate fields if editing
  useEffect(() => {
    if (noteToEdit) {
      setTitle(noteToEdit.title);
      setContent(noteToEdit.content);
      setIsPinned(noteToEdit.isPinned);
      setIsArchived(noteToEdit.isArchived);
      setColor(noteToEdit.color || '#ffffff');
      setIsChecklist(noteToEdit.isChecklist || false);
      setChecklistItems(noteToEdit.checklistItems || []);
      setTags(noteToEdit.tags || []);
      setReminderDate(noteToEdit.reminderDate || null);
    } else {
      setTitle('');
      setContent('');
      setIsPinned(false);
      setIsArchived(false);
      setColor('#ffffff');
      setIsChecklist(false);
      setChecklistItems([]);
      setTags([]);
      setReminderDate(null);
    }
    setShowTagInput(false);
    setTagInput('');
  }, [noteToEdit, open]);

  const handleSave = () => {
    // Don't save completely empty notes
    if (!title.trim() && !content.trim() && checklistItems.length === 0) {
      onClose();
      return;
    }

    const noteData = {
      title,
      content,
      isPinned,
      isArchived,
      color,
      isChecklist,
      checklistItems,
      tags,
      reminderDate
    };

    if (noteToEdit) {
      updateNote(noteToEdit.id, noteData);
    } else {
      addNote(noteData);
    }
    onClose();
  };

  const handleDelete = () => {
    if (noteToEdit) {
      deleteNote(noteToEdit.id);
    }
    onClose();
  };

  const addChecklistItem = () => {
    setChecklistItems([...checklistItems, { id: uuidv4(), text: '', completed: false }]);
  };

  const updateChecklistItem = (id: string, text: string, completed: boolean) => {
    setChecklistItems(items => items.map(item => item.id === id ? { ...item, text, completed } : item));
  };

  const removeChecklistItem = (id: string) => {
    setChecklistItems(items => items.filter(item => item.id !== id));
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
      setShowTagInput(false);
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <Dialog
      open={open}
      onClose={handleSave}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        style: {
          padding: 8,
          backgroundColor: color,
          transition: 'background-color 0.3s ease'
        }
      }}
    >
      <DialogContent sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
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
          <IconButton onClick={() => setIsPinned(!isPinned)} sx={{ color: isPinned ? '#333' : '#666' }}>
            {isPinned ? <PushPinFilledIcon /> : <PushPinIcon />}
          </IconButton>
        </Box>

        {!isChecklist ? (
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
        ) : (
          <Box sx={{ mt: 2 }}>
            {checklistItems.map(item => (
              <Box key={item.id} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Checkbox
                  checked={item.completed}
                  onChange={(e) => updateChecklistItem(item.id, item.text, e.target.checked)}
                  size="small"
                />
                <TextField
                  fullWidth
                  variant="standard"
                  value={item.text}
                  onChange={(e) => updateChecklistItem(item.id, e.target.value, item.completed)}
                  InputProps={{ disableUnderline: true }}
                  sx={{ textDecoration: item.completed ? 'line-through' : 'none', opacity: item.completed ? 0.6 : 1 }}
                />
                <IconButton size="small" onClick={() => removeChecklistItem(item.id)}>
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Box>
            ))}
            <Button size="small" onClick={addChecklistItem} sx={{ ml: 4, mt: 1, textTransform: 'none' }}>
              + List item
            </Button>
          </Box>
        )}

        {/* Tags Display */}
        {tags.length > 0 && (
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
            {tags.map(tag => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                onDelete={() => removeTag(tag)}
                sx={{ backgroundColor: 'rgba(0,0,0,0.08)' }}
              />
            ))}
          </Box>
        )}
        {showTagInput && (
           <TextField
              margin="dense"
              placeholder="Enter tag and press Enter"
              variant="standard"
              size="small"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              autoFocus
              sx={{ mt: 1 }}
           />
        )}

        {/* Reminder Display */}
        {reminderDate && (
          <Box sx={{ mt: 2 }}>
            <Chip
              icon={<NotificationsIcon fontSize="small" />}
              label={`Reminder: ${new Date(reminderDate).toLocaleString()}`}
              onDelete={() => setReminderDate(null)}
              size="small"
              sx={{ backgroundColor: 'rgba(0,0,0,0.08)' }}
            />
          </Box>
        )}

      </DialogContent>
      <DialogActions sx={{ justifyContent: 'space-between', px: 3, pb: 2, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
          <Tooltip title="Background options">
            <IconButton size="small" onClick={(e) => setColorAnchorEl(e.currentTarget)}>
              <PaletteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={isChecklist ? "Hide checkboxes" : "Show checkboxes"}>
             <IconButton size="small" onClick={() => setIsChecklist(!isChecklist)}>
               <ChecklistIcon fontSize="small" />
             </IconButton>
          </Tooltip>
          <Tooltip title="Add label">
             <IconButton size="small" onClick={() => setShowTagInput(!showTagInput)}>
               <LabelIcon fontSize="small" />
             </IconButton>
          </Tooltip>
          <Tooltip title="Remind me">
             <IconButton size="small" onClick={() => {
                // simple quick reminder: 1 day from now
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                setReminderDate(tomorrow.toISOString());
             }}>
               <NotificationsIcon fontSize="small" />
             </IconButton>
          </Tooltip>
          <Tooltip title="Archive">
             <IconButton size="small" onClick={() => {
                setIsArchived(true);
                setIsPinned(false); // Can't be pinned and archived usually
                // In a real app we might just save and close instantly here
             }}>
               <ArchiveIcon fontSize="small" />
             </IconButton>
          </Tooltip>
          {noteToEdit && (
            <Tooltip title="Delete note">
              <IconButton size="small" onClick={handleDelete} sx={{ color: '#d32f2f' }}>
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
        <Button onClick={handleSave} variant="contained" disableElevation>
          {noteToEdit ? 'Save' : 'Add Note'}
        </Button>
      </DialogActions>

      <Popover
        open={Boolean(colorAnchorEl)}
        anchorEl={colorAnchorEl}
        onClose={() => setColorAnchorEl(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        PaperProps={{
          sx: { p: 1, display: 'flex', gap: 1 }
        }}
      >
        {COLORS.map(c => (
          <Box
            key={c}
            onClick={() => { setColor(c); setColorAnchorEl(null); }}
            sx={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              backgroundColor: c,
              cursor: 'pointer',
              border: '1px solid #ccc'
            }}
          />
        ))}
      </Popover>
    </Dialog>
  );
};

export default NoteEditorModal;
