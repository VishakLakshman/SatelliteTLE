import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#4da6ff'
    },
    background: {
      default: '#0b0f1a',
      paper: '#121826'
    }
  },
  typography: {
    fontFamily: 'Inter, Roboto, sans-serif'
  }
})