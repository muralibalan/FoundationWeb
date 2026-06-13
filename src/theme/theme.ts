import createTheme from '@mui/material/styles/createTheme';

const baseConfig = {
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: ['Inter', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'].join(','),
    h1: { fontSize: '3rem', fontWeight: 700, lineHeight: 1.05 },
    h2: { fontSize: '2.25rem', fontWeight: 700, lineHeight: 1.1 },
    h3: { fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.2 },
    h4: { fontSize: '1.35rem', fontWeight: 700, lineHeight: 1.3 },
    body1: { fontSize: '1rem', lineHeight: 1.75 },
    body2: { fontSize: '0.95rem', lineHeight: 1.7 }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, textTransform: 'none', padding: '12px 24px', minHeight: 44 }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 24, boxShadow: '0 20px 45px rgba(16, 42, 58, 0.08)' }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 24 }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999 }
      }
    }
  }
};

export const getAppTheme = (mode: 'light' | 'dark') =>
  createTheme({
    ...baseConfig,
    palette: {
      mode,
      primary: { main: '#0b4d5c', contrastText: '#fff' },
      secondary: { main: '#f1c56d', contrastText: '#0b4d5c' },
      background: { default: mode === 'light' ? '#f8f7f2' : '#09121c', paper: mode === 'light' ? '#ffffff' : '#0f2130' },
      text: { primary: mode === 'light' ? '#102a3a' : '#f4f6fb', secondary: mode === 'light' ? '#475b6a' : '#cbd5e1' },
      success: { main: '#1f8a7d' }
    }
  });

export default getAppTheme('light');
