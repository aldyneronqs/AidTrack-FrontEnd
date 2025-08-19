// src/pages/DashboardPage.tsx
import * as React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

const DashboardPage = () => {
  const { user, logout } = useAuth();

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Welcome to your Dashboard, {user?.name}
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        This is a protected page that only authenticated users can access.
      </Typography>
      <Button 
        variant="contained" 
        onClick={logout}
        sx={{ mt: 2 }}
      >
        Log Out
      </Button>
    </Box>
  );
};

export default DashboardPage;