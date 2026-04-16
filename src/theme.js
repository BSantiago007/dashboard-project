import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#06997d',
      light: '#4dccaa',
      dark: '#006853',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#f5f5f5',
    },
    background: {
      default: '#f0f4f3',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#06997d',
          color: '#ffffff',
        },
      },
    },
  },
});

export default theme;
