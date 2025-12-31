
import { Typography, Container, Card, CardContent, Box, CssBaseline } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';

import CodeEditor from './components/CodeEditor.jsx'
import Footer from './components/Footer.jsx'

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#0a1929',
      paper: '#1e2a3a',
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontSize: '1rem',
          fontWeight: 600,
          padding: '10px 24px',
        },
      },
    },
  },
})

function App() {
  return (
    <>
      <ThemeProvider theme={darkTheme}>
        <CssBaseline />
        <Box sx={{ 
          minHeight: '100vh', 
          background: 'linear-gradient(135deg, #0a1929 0%, #1a2332 100%)',
          py: 4
        }}>
          <Container maxWidth="xl">
            <Typography 
              variant="h2" 
              sx={{
                textAlign: "center", 
                mt: 2, 
                mb: 4,
                backgroundColor: darkTheme.palette.text.primary,
                backgroundClip: 'text',
                textFillColor: 'transparent',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              CWorkbench Compiler
            </Typography>
            <Card sx={{ 
              maxWidth: '1400px', 
              mx: 'auto', 
              mt: 2,
              backgroundColor: 'rgba(30, 42, 58, 0.9)',
              backdropFilter: 'blur(10px)',
            }}>
              <CardContent sx={{ p: 4 }}>
                <CodeEditor></CodeEditor>
              </CardContent>
            </Card>
            <Footer></Footer>
          </Container>
        </Box>
      </ThemeProvider>
    </>
  )
}

export default App
