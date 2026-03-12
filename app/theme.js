import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#EFE7D2',
    },
    secondary: {
      main: '#0A0B0A',
    },
    background: {
      default: '#0A0B0A',
      paper: '#181818',
    },
    text: {
      primary: '#EFE7D2',
      secondary: 'rgba(239, 231, 210, 0.7)',
    },
  },
  typography: {
    fontFamily: "'Satoshi', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: {
      fontFamily: "'Forum', serif",
    },
    h2: {
      fontFamily: "'Forum', serif",
    },
    h3: {
      fontFamily: "'Forum', serif",
    },
    h4: {
      fontFamily: "'Forum', serif",
    },
    h5: {
      fontFamily: "'Forum', serif",
    },
    h6: {
      fontFamily: "'Forum', serif",
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#0A0B0A',
          color: '#EFE7D2',
        },
      },
    },
  },
})

export default theme
