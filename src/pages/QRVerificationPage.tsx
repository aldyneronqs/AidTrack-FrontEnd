import * as React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Divider, 
  Grid, 
  Button,
  TextField,
  Avatar,
  Paper,
  Chip,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import { 
  QrCodeScanner, 
  KeyboardArrowRight, 
  History, 
  ContactPage, 
  CheckCircle,
  Warning 
} from '@mui/icons-material';

export default function EligibilityChecker() {
  const [scanData, setScanData] = React.useState({
    name: "John Doe",
    householdId: "AA-0001",
    status: "Eligible",
    lastClaim: "2024-03-16",
    lastItem: "Food Kit A"
  });

  return (
    <Box sx={{
      maxWidth: 1200,
      margin: '0 auto',
      p: 3,
      backgroundColor: '#f9f9f9',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <Typography variant="h4" sx={{ 
        mb: 4,
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'center'
      }}>
        Eligibility Checker
      </Typography>

      <Grid container spacing={4}>
        {/* QR Scan Section */}
        <Grid item xs={12} md={6}>
          <Card sx={{ 
            height: '100%',
            boxShadow: 3,
            borderRadius: 2,
            borderLeft: '4px solid #EA5D5D'
          }}>
            <CardContent>
              <Typography variant="h5" sx={{ 
                fontWeight: 'bold',
                mb: 2,
                color: '#2c3e50'
              }}>
                QR Code Scanner
              </Typography>
              
              <Divider sx={{ mb: 3 }} />
              
              <Box sx={{
                backgroundColor: '#f5f5f5',
                p: 3,
                borderRadius: 2,
                mb: 3,
                textAlign: 'center'
              }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Scanning Parameters
                </Typography>
                <Typography variant="body2">
                  <strong>A</strong> - AQ: 0.5GHz, 0.5GHz, 1mm
                </Typography>
              </Box>
              
              <Typography variant="body1" sx={{ mb: 2 }}>
                Or enter details manually:
              </Typography>
              
              <TextField
                fullWidth
                label="Resident ID or Name"
                variant="outlined"
                sx={{ mb: 3 }}
              />
              
              <Button
                fullWidth
                variant="contained"
                startIcon={<QrCodeScanner />}
                sx={{
                  py: 2,
                  borderRadius: 2,
                  backgroundColor: '#EA5D5D',
                  '&:hover': {
                    backgroundColor: '#d04c4c'
                  }
                }}
              >
                Scan QR Code
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Resident Info Section */}
        <Grid item xs={12} md={6}>
          <Card sx={{ 
            height: '100%',
            boxShadow: 3,
            borderRadius: 2,
            borderLeft: '4px solid #3498db'
          }}>
            <CardContent>
              <Typography variant="h5" sx={{ 
                fontWeight: 'bold',
                mb: 2,
                color: '#2c3e50'
              }}>
                Resident Information
              </Typography>
              
              <Divider sx={{ mb: 3 }} />
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ 
                  bgcolor: '#EA5D5D',
                  width: 60,
                  height: 60,
                  mr: 2,
                  fontSize: '1.5rem'
                }}>
                  {scanData.name.split(' ').map(n => n[0]).join('')}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {scanData.name}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#7f8c8d' }}>
                    Household ID: {scanData.householdId}
                  </Typography>
                  <Chip
                    label={scanData.status}
                    icon={scanData.status === "Eligible" ? <CheckCircle /> : <Warning />}
                    color={scanData.status === "Eligible" ? "success" : "warning"}
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Box>
              
              <Typography variant="subtitle1" sx={{ 
                fontWeight: 'bold',
                mb: 1
              }}>
                Claim History
              </Typography>
              
              <Paper elevation={0} sx={{ 
                p: 2,
                mb: 3,
                backgroundColor: '#f5f5f5',
                borderRadius: 2
              }}>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
                  Last Claim: {scanData.lastClaim} ({scanData.lastItem})
                </Typography>
                <Typography variant="body2" sx={{ 
                  color: '#7f8c8d',
                  mt: 1
                }}>
                  Detailed history available in Resident Management.
                </Typography>
              </Paper>
              
              <Divider sx={{ my: 3 }} />
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<History />}
                    sx={{
                      py: 1.5,
                      borderRadius: 2
                    }}
                  >
                    View History
                  </Button>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<ContactPage />}
                    sx={{
                      py: 1.5,
                      borderRadius: 2
                    }}
                  >
                    Check Contact
                  </Button>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Button
                    fullWidth
                    variant="contained"
                    endIcon={<KeyboardArrowRight />}
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      backgroundColor: '#3498db',
                      '&:hover': {
                        backgroundColor: '#2980b9'
                      }
                    }}
                  >
                    Generate QR
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      {/* Recent Activity Section */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
          Recent Verification Activity
        </Typography>
        <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
          <List>
            {[
              { id: 1, name: "Maria Santos", time: "10:30 AM", status: "Verified" },
              { id: 2, name: "Juan Dela Cruz", time: "9:45 AM", status: "Pending" },
              { id: 3, name: "Liwayway Martinez", time: "9:15 AM", status: "Verified" }
            ].map((item) => (
              <ListItem key={item.id} divider>
                <ListItemText
                  primary={item.name}
                  secondary={`Verified at ${item.time}`}
                />
                <Chip
                  label={item.status}
                  color={item.status === "Verified" ? "success" : "warning"}
                  size="small"
                />
              </ListItem>
            ))}
          </List>
        </Card>
      </Box>
    </Box>
  );
}