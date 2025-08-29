import { createTheme } from '@mui/material/styles';

// Create a theme instance.
const theme = createTheme({
  palette: {
    primary: {
      main: '#3B82F6', // Tailwind's blue-500
      light: '#60A5FA', // Tailwind's blue-400
      dark: '#2563EB', // Tailwind's blue-600
    },
    secondary: {
      main: '#10B981', // Tailwind's green-500
      light: '#34D399', // Tailwind's green-400
      dark: '#059669', // Tailwind's green-600
    },
    error: {
      main: '#EF4444', // Tailwind's red-500
      light: '#F87171', // Tailwind's red-400
      dark: '#DC2626', // Tailwind's red-600
    },
    warning: {
      main: '#F59E0B', // Tailwind's amber-500
    },
    info: {
      main: '#6366F1', // Tailwind's indigo-500
    },
    success: {
      main: '#10B981', // Tailwind's green-500
    },
    background: {
      default: '#F9FAFB', // Tailwind's gray-50
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1F2937', // Tailwind's gray-800
      secondary: '#4B5563', // Tailwind's gray-600
      disabled: '#9CA3AF', // Tailwind's gray-400
    },
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0px 1px 2px rgba(0, 0, 0, 0.06), 0px 1px 3px rgba(0, 0, 0, 0.1)',
    '0px 1px 5px rgba(0, 0, 0, 0.05), 0px 1px 8px rgba(0, 0, 0, 0.1)',
    '0px 2px 4px -1px rgba(0, 0, 0, 0.06), 0px 4px 6px -1px rgba(0, 0, 0, 0.1)',
    '0px 4px 6px -2px rgba(0, 0, 0, 0.05), 0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
    // ... other shadows can remain default
    ...Array(20).fill(''),
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
          fontWeight: 500,
          textTransform: 'none',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 6px -2px rgba(0, 0, 0, 0.05), 0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px rgba(0, 0, 0, 0.06)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 12,
        },
      },
    },
  },
});

export default theme;
