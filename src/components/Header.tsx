import { useState } from 'react';
import {
  Box,
  Typography,
  InputAdornment,
  OutlinedInput,
  Container,
  Button
} from '@mui/material';
import { Search as SearchIcon, Add as AddIcon, Dashboard as DashboardIcon } from '@mui/icons-material';
import { useNoteStore } from '../store/useNoteStore';
import NoteEditorModal from './NoteEditorModal';

const Header = () => {
  const { searchQuery, setSearchQuery } = useNoteStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="sm">
        {/* Top App Bar Area */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>

          {/* Logo and Title */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: '2px solid #333',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'transparent'
              }}
            >
               <DashboardIcon sx={{ color: '#333' }} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#333' }}>
              Work
            </Typography>
          </Box>

          {/* Add Button */}
          <Button
            variant="contained"
            onClick={() => setIsModalOpen(true)}
            sx={{
                minWidth: '48px',
                width: '48px',
                height: '48px',
                borderRadius: 3,
                p: 0
            }}
          >
            <AddIcon />
          </Button>
        </Box>

        {/* Search Bar */}
        <OutlinedInput
          fullWidth
          placeholder="Search task.."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#333' }} />
            </InputAdornment>
          }
          sx={{
             borderRadius: '12px',
             backgroundColor: '#fff',
             border: '2px solid #333',
             height: '56px',
             '& .MuiOutlinedInput-input': {
                 padding: '16.5px 14px',
                 fontWeight: 500,
             }
          }}
        />
      </Container>

      {/* Editor Modal for creating a new note */}
      <NoteEditorModal
         open={isModalOpen}
         onClose={() => setIsModalOpen(false)}
      />
    </Box>
  );
};

export default Header;