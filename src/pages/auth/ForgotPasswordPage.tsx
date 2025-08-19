// src/pages/auth/ForgotPasswordPage.tsx
import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  CircularProgress,
  Paper
} from '@mui/material';
import { Link } from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    
    const result = await forgotPassword(email);
    
    if (result.success) {
      setMessage(result.message || 'Password reset email sent');
    } else {
      setError(result.message || 'Failed to send reset email');
    }
    
    setLoading(false);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5'
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: '100%',
          maxWidth: 400,
          borderRadius: 2
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', mb: 3 }}>
          Forgot Password
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 3 }}>
          Input your email and wait for email confirmation
        </Typography>

        {error && (
          <Typography color="error" align="center" sx={{ mb: 2 }}>
            {error}
          </Typography>
        )}

        {message && (
          <Typography color="success.main" align="center" sx={{ mb: 2 }}>
            {message}
          </Typography>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 3 }}
          />
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              mt: 1,
              mb: 2,
              py: 1.5,
              backgroundColor: '#EA5D5D',
              '&:hover': {
                backgroundColor: '#C04A4A',
              }
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Send Confirmation'}
          </Button>
          
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Link 
              href="#" 
              onClick={() => navigate('/login')} 
              sx={{ color: '#EA5D5D', textDecoration: 'none' }}
            >
              Try other way
            </Link>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default ForgotPasswordPage;