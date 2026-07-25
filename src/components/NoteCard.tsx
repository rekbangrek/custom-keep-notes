import { Card, CardContent, Typography, Box, Chip, Checkbox } from '@mui/material';
import {
  PushPin as PushPinFilledIcon,
  Archive as ArchiveIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onClick: () => void;
}

const NoteCard = ({ note, onClick }: NoteCardProps) => {
  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(note.createdAt));

  return (
    <Card
      onClick={onClick}
      sx={{
         cursor: 'pointer',
         height: '100%',
         display: 'flex',
         flexDirection: 'column',
         justifyContent: 'space-between',
         backgroundColor: note.color || '#ffffff',
         position: 'relative',
         '&:hover .card-actions': {
           opacity: 1
         }
      }}
    >
      {/* Pinned Indicator */}
      {note.isPinned && (
        <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
           <PushPinFilledIcon fontSize="small" sx={{ color: '#555' }} />
        </Box>
      )}

      {/* Archived Indicator */}
      {note.isArchived && (
         <Box sx={{ position: 'absolute', top: 8, right: note.isPinned ? 32 : 8 }}>
            <ArchiveIcon fontSize="small" sx={{ color: '#555' }} />
         </Box>
      )}

      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 }, flexGrow: 1 }}>
        <Typography variant="h6" sx={{ mb: 1, pr: note.isPinned || note.isArchived ? 4 : 0, fontWeight: 700, color: '#333' }}>
          {note.title}
        </Typography>

        {!note.isChecklist ? (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 10,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              mb: 2,
              lineHeight: 1.6
            }}
          >
            {note.content}
          </Typography>
        ) : (
          <Box sx={{ mb: 2 }}>
            {note.checklistItems?.slice(0, 5).map(item => (
               <Box key={item.id} sx={{ display: 'flex', alignItems: 'center' }}>
                  <Checkbox
                    checked={item.completed}
                    size="small"
                    disableRipple
                    sx={{ p: 0.5, pointerEvents: 'none' }}
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      textDecoration: item.completed ? 'line-through' : 'none',
                      opacity: item.completed ? 0.6 : 1,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {item.text}
                  </Typography>
               </Box>
            ))}
            {(note.checklistItems?.length || 0) > 5 && (
               <Typography variant="caption" sx={{ color: '#666', ml: 1, mt: 0.5, display: 'block' }}>
                 +{note.checklistItems.length - 5} more items
               </Typography>
            )}
          </Box>
        )}

        {/* Tags */}
        <Box sx={{ mt: 'auto', display: 'flex', flexDirection: 'column', gap: 1 }}>
          {note.reminderDate && (
            <Box>
               <Chip
                  icon={<TimeIcon fontSize="small" sx={{ fontSize: '1rem' }} />}
                  label={new Date(note.reminderDate).toLocaleDateString()}
                  size="small"
                  sx={{ height: 22, fontSize: '0.75rem', backgroundColor: 'rgba(0,0,0,0.08)' }}
               />
            </Box>
          )}

          {/* Tags */}
          {note.tags && note.tags.length > 0 && (
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
              {note.tags.map(tag => (
                 <Chip key={tag} label={tag} size="small" sx={{ height: 20, fontSize: '0.7rem', backgroundColor: 'rgba(0,0,0,0.08)' }} />
              ))}
            </Box>
          )}
        </Box>

      </CardContent>

      {/* Footer Area */}
      <Box sx={{ px: 2, pb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption" sx={{ color: '#888', fontWeight: 600 }}>
          {formattedDate}
        </Typography>
      </Box>
    </Card>
  );
};

export default NoteCard;
