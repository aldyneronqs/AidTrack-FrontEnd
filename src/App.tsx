import * as React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ChangePasswordPage from './pages/auth/ChangePasswordPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import NotFoundPage from './pages/NotFoundPage';
import { SnackbarProvider } from 'notistack';
import SchedulePage from './pages/SchedulePage';
import QRVerificationPage from './pages/QRVerificationPage';

// Customize your theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#EA5D5D', // Your brand red color
    },
    secondary: {
      main: '#1976D2', // A blue color for secondary actions
    },
    background: {
      default: '#f5f5f5', // Light gray background
    },
    success: {
      main: '#4CAF50', // Green for success notifications
    },
    error: {
      main: '#F44336', // Red for error notifications
    },
    info: {
      main: '#2196F3', // Blue for info notifications
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none', // Buttons won't be all uppercase
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8, // More rounded buttons
          padding: '8px 16px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12, // More rounded papers/cards
        },
      },
    },
    // Customize notistack notifications to match your theme
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          borderRadius: '12px !important',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider
        maxSnack={3}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/change-password" element={<ChangePasswordPage />} />
              <Route path="/schedules" element={ <ProtectedRoute><SchedulePage /> </ProtectedRoute> } />
              <Route path="/qr-verify" element={<ProtectedRoute><QRVerificationPage /></ProtectedRoute>} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                } 
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Router>
        </AuthProvider>
      </SnackbarProvider>
    </ThemeProvider>
  );
}

export default App;