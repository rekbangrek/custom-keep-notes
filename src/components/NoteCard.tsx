import { Card, CardContent, Typography, Box, IconButton } from '@mui/material';
import { NotificationsNone as NotificationsNoneIcon } from '@mui/icons-material';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onClick: () => void;
}

const NoteCard = ({ note, onClick }: NoteCardProps) => {
  // Format the date like "12 Dec"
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
         justifyContent: 'space-between'
      }}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 700, color: '#333' }}>
          {note.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 5,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            mb: 2,
            lineHeight: 1.6
          }}
        >
          {note.content}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
          <Typography variant="caption" sx={{ color: '#888', fontWeight: 600 }}>
            {formattedDate}
          </Typography>
          <IconButton size="small" onClick={(e) => { e.stopPropagation(); /* Add reminder logic later */ }}>
            <NotificationsNoneIcon sx={{ color: '#333', fontSize: 20 }} />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NoteCard;