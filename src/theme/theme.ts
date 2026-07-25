import { createTheme } from '@mui/material/styles';

const primaryYellow = '#fbbc05';
const darkBorder = '#333333';
const bgWhite = '#ffffff';

export const theme = createTheme({
  palette: {
    primary: {
      main: darkBorder,
    },
    background: {
      default: primaryYellow,
      paper: bgWhite,
    },
    text: {
      primary: '#202124',
      secondary: '#5f6368',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 700,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
    }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        body {
          background-color: ${primaryYellow};
        }
      `,
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: `2px solid ${darkBorder}`,
          boxShadow: 'none',
          padding: 16,
          backgroundColor: bgWhite,
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
             transform: 'translateY(-2px)',
             boxShadow: `4px 4px 0px 0px ${darkBorder}`
          }
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 700,
        },
        contained: {
          backgroundColor: primaryYellow,
          color: darkBorder,
          border: `2px solid ${darkBorder}`,
          boxShadow: 'none',
          '&:hover': {
            backgroundColor: '#f5b500',
            boxShadow: 'none',
          },
        },
      },
    },
    MuiIconButton: {
       styleOverrides: {
         root: {
            color: darkBorder,
         }
       }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: bgWhite,
          border: `2px solid ${darkBorder}`,
          '& fieldset': {
            border: 'none',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
             border: 'none',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
             border: 'none',
          },
        },
      },
    },
    MuiDialog: {
       styleOverrides: {
          paper: {
             borderRadius: 24,
             border: `2px solid ${darkBorder}`,
             boxShadow: `8px 8px 0px 0px ${darkBorder}`,
          }
       }
    }
  },
});