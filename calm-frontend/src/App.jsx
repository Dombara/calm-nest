import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

// Import components
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import AudioTherapy from './pages/AudioTherapy';
import ReadingTherapy from './pages/ReadingTherapy';
import YogaTherapy from './pages/YogaTherapy';
import LaughTherapy from './pages/LaughTherapy';
import TalkingTherapy from './pages/TalkingTherapy';
import ChildTherapy from './pages/ChildTherapy';
import SpiritualTherapy from './pages/SpiritualTherapy';
import SpecialTherapy from './pages/SpecialTherapy';
import Contact from './pages/Contact';
import ProtectedRoute from './components/ProtectedRoute';

// Create theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#00a2ff',
      light: '#80F7D1',
      dark: '#00488F',
    },
    secondary: {
      main: '#80F7D1',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '3rem',
    },
    h2: {
      fontWeight: 600,
      fontSize: '2.5rem',
    },
    h3: {
      fontWeight: 600,
      fontSize: '2rem',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 25,
          padding: '12px 24px',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Box 
            sx={{ 
              minHeight: '100vh',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Navbar />
            <Box sx={{ flex: 1, width: '100%' }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/audio-therapy" element={<ProtectedRoute><AudioTherapy /></ProtectedRoute>} />
                <Route path="/reading-therapy" element={<ProtectedRoute><ReadingTherapy /></ProtectedRoute>} />
                <Route path="/yoga-therapy" element={<ProtectedRoute><YogaTherapy /></ProtectedRoute>} />
                <Route path="/laugh-therapy" element={<ProtectedRoute><LaughTherapy /></ProtectedRoute>} />
                <Route path="/talking-therapy" element={<ProtectedRoute><TalkingTherapy /></ProtectedRoute>} />
                <Route path="/child-therapy" element={<ProtectedRoute><ChildTherapy /></ProtectedRoute>} />
                <Route path="/spiritual-therapy" element={<ProtectedRoute><SpiritualTherapy /></ProtectedRoute>} />
                <Route path="/special-therapy" element={<ProtectedRoute><SpecialTherapy /></ProtectedRoute>} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </Box>
          </Box>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
