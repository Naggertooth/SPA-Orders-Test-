import { createTheme } from '@mui/material/styles';

// Modern dark dashboard theme
export const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0f1115', // page background
      paper: '#151923',   // surfaces/cards
    },
    primary: {
      main: '#7c9eff', // soft electric blue
    },
    secondary: {
      main: '#6ee7b7', // mint accent
    },
    text: {
      primary: '#e6e9ef',
      secondary: '#9aa4b2',
    },
    divider: 'rgba(255,255,255,0.08)'
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: '#111827',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: '1px solid rgba(255,255,255,0.06)'
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          backgroundColor: '#151923',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: '#151923',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
        },
      },
    },
  },
  typography: {
    fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
  },
});


