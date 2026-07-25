import { Box } from '@mui/material';
import Header from './components/Header';
import NoteGrid from './components/NoteGrid';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Box sx={{ flexGrow: 1 }}>
        <NoteGrid />
      </Box>
    </Box>
  );
}

export default App;