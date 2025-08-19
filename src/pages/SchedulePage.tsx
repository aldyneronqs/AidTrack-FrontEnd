import * as React from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Select, 
  MenuItem, 
  Button,
  Grid,
  Paper,
  Card,
  CardContent,
  Container,
  InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import backgroundImage from '../assets/images/Background.jpg';

const SchedulePage = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedMonth, setSelectedMonth] = React.useState('');
  const [selectedBarangay, setSelectedBarangay] = React.useState('');
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);

  // Sample schedule data
  const schedules = [
    { date: 'July 20, 2025', time: '9:00 AM - 12:00 PM', location: 'Covered Court', barangay: 'Brgy. Poblacion', items: 'Food packs, Hygiene kits, Water containers' },
    { date: 'July 21, 2025', time: '12:00 PM - 2:00 PM', location: 'Community Hall', barangay: 'Brgy. San Matias', items: 'Food packs, Medicines' },
    { date: 'July 23, 2025', time: '7:00 AM - 10:00 AM', location: 'Sport Complex', barangay: 'Brgy. San Vicente', items: 'Food packs, Clothing, Blankets' },
    { date: 'August 1, 2025', time: '7:00 AM - 12:00 PM', location: 'Covered Court', barangay: 'Brgy. Santo Rosario', items: 'Food packs, Hygiene kits, School supplies' },
    { date: 'August 5, 2025', time: '8:00 AM - 3:00 PM', location: 'Barangay Hall', barangay: 'Brgy. Sapa', items: 'Food packs, Water containers, First aid kits' },
    { date: 'August 8, 2025', time: '11:00 AM - 4:00 PM', location: 'Plaza', barangay: 'Brgy. Moras Dela Paz', items: 'Food packs, Hygiene kits, Toys for children' }
  ];

  const barangays = ['Brgy. Poblacion','Brgy. San Matias','Brgy. San Vicente','Brgy. Santo Rosario','Brgy. Sapa','Brgy. Moras Dela Paz'];
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  // Filter schedules
  const filteredSchedules = schedules.filter(schedule => {
    const matchesSearch = schedule.barangay.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         schedule.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMonth = !selectedMonth || schedule.date.includes(selectedMonth);
    const matchesBarangay = !selectedBarangay || schedule.barangay === selectedBarangay;
    const matchesDate = !selectedDate || 
                       (selectedDate && schedule.date === selectedDate.toLocaleDateString('en-US', {
                         year: 'numeric',
                         month: 'long',
                         day: 'numeric'
                       }));
    return matchesSearch && matchesMonth && matchesBarangay && matchesDate;
  });

  // Split into two columns
  const leftColumn = filteredSchedules.filter((_, i) => i % 2 === 0);
  const rightColumn = filteredSchedules.filter((_, i) => i % 2 === 1);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ 
        p: 4,
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        color: 'white'
      }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          {/* Header */}
          <Box sx={{ mb: 4, py: 4 }}>
            <Typography variant="h3" sx={{ 
              fontWeight: 'bold', 
              mb: 2,
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
            }}>
              Upcoming Relief Schedule
            </Typography>
            <Typography variant="h6" sx={{ 
              maxWidth: 800,
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
            }}>
              Stay informed about the dates, times, and locations of aid distributions in your area.
            </Typography>
          </Box>

          {/* Filters Section */}
          <Paper elevation={3} sx={{ 
            p: 3, 
            mb: 4, 
            borderRadius: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.9)'
          }}>
            <Typography variant="h5" gutterBottom sx={{ 
              fontWeight: 'bold', 
              mb: 3,
              color: '#2E3A59'
            }}>
              Filter Schedules
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  placeholder="Search schedules..."
                  variant="outlined"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <Select 
                  fullWidth 
                  displayEmpty 
                  value={selectedMonth} 
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  renderValue={(selected) => selected || "Select Month"}
                  variant="outlined"
                >
                  <MenuItem value="">All Months</MenuItem>
                  {months.map((month, index) => (
                    <MenuItem key={index} value={month}>{month}</MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <Select 
                  fullWidth 
                  displayEmpty 
                  value={selectedBarangay} 
                  onChange={(e) => setSelectedBarangay(e.target.value)}
                  renderValue={(selected) => selected || "Select Barangay"}
                  variant="outlined"
                >
                  <MenuItem value="">All Barangays</MenuItem>
                  {barangays.map((barangay, index) => (
                    <MenuItem key={index} value={barangay}>{barangay}</MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <DatePicker 
                  label="Select Date" 
                  value={selectedDate} 
                  onChange={(newValue) => setSelectedDate(newValue)} 
                  renderInput={(params) => <TextField {...params} fullWidth />} 
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <Button 
                  fullWidth 
                  variant="contained"
                  color="error"
                  onClick={() => { 
                    setSearchTerm(''); 
                    setSelectedMonth(''); 
                    setSelectedBarangay(''); 
                    setSelectedDate(null); 
                  }}
                  sx={{ height: '56px' }}
                >
                  Clear Filters
                </Button>
              </Grid>
            </Grid>
          </Paper>

          {/* Schedule of Events Container */}
          <Paper elevation={3} sx={{ 
            p: 3, 
            mb: 4, 
            borderRadius: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.9)'
          }}>
            <Typography variant="h5" gutterBottom sx={{ 
              fontWeight: 'bold', 
              mb: 3,
              color: '#2E3A59'
            }}>
              Schedule of Events
            </Typography>

            <Grid container spacing={3}>
              {/* Left Column */}
              <Grid item xs={12} md={5}>
                {leftColumn.map((schedule, index) => (
                  <Box key={index} sx={{ 
                    mb: 3, 
                    p: 3, 
                    borderRadius: 2,
                    backgroundColor: '#f5f5f5',
                    borderLeft: '4px solid #EA5D5D',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 'bold', 
                      mb: 1.5,
                      color: '#EA5D5D'
                    }}>
                      {schedule.date}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <ScheduleIcon sx={{ color: '#666', mr: 1 }} />
                      <Typography variant="body1" sx={{ color: '#444' }}>
                        {schedule.time}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <LocationOnIcon sx={{ color: '#666', mr: 1 }} />
                      <Typography variant="body1" sx={{ color: '#444' }}>
                        {schedule.location}
                      </Typography>
                    </Box>
                    <Box sx={{ 
                      backgroundColor: '#fff', 
                      p: 2, 
                      borderRadius: 1, 
                      border: '1px solid #eee'
                    }}>
                      <Typography variant="body1" sx={{ mb: 1, color: '#333' }}>
                        <Box component="span" sx={{ fontWeight: 'bold' }}>Barangay:</Box> {schedule.barangay}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#555' }}>
                        <Box component="span" sx={{ fontWeight: 'bold' }}>Items:</Box> {schedule.items}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Grid>

              {/* Right Column */}
              <Grid item xs={12} md={5}>
                {rightColumn.map((schedule, index) => (
                  <Box key={index} sx={{ 
                    mb: 3, 
                    p: 3, 
                    borderRadius: 2,
                    backgroundColor: '#f5f5f5',
                    borderLeft: '4px solid #EA5D5D',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 'bold', 
                      mb: 1.5,
                      color: '#EA5D5D'
                    }}>
                      {schedule.date}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <ScheduleIcon sx={{ color: '#666', mr: 1 }} />
                      <Typography variant="body1" sx={{ color: '#444' }}>
                        {schedule.time}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <LocationOnIcon sx={{ color: '#666', mr: 1 }} />
                      <Typography variant="body1" sx={{ color: '#444' }}>
                        {schedule.location}
                      </Typography>
                    </Box>
                    <Box sx={{ 
                      backgroundColor: '#fff', 
                      p: 2, 
                      borderRadius: 1, 
                      border: '1px solid #eee'
                    }}>
                      <Typography variant="body1" sx={{ mb: 1, color: '#333' }}>
                        <Box component="span" sx={{ fontWeight: 'bold' }}>Barangay:</Box> {schedule.barangay}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#555' }}>
                        <Box component="span" sx={{ fontWeight: 'bold' }}>Items:</Box> {schedule.items}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Grid>

              {/* Stats Column */}
              <Grid item xs={12} md={2}>
                <Card sx={{ 
                  mb: 3, 
                  borderRadius: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ 
                      fontWeight: 'bold',
                      color: '#2E3A59'
                    }}>
                      Total Distributions
                    </Typography>
                    <Typography variant="h3" sx={{ 
                      fontWeight: 'bold', 
                      color: '#EA5D5D',
                      fontSize: '3rem'
                    }}>
                      12+
                    </Typography>
                  </CardContent>
                </Card>

                <Card sx={{ 
                  borderRadius: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 3 }}>
                    <Typography variant="h6" gutterBottom sx={{ 
                      fontWeight: 'bold',
                      color: '#2E3A59'
                    }}>
                      Targeted Barangays
                    </Typography>
                    <Typography variant="h3" sx={{ 
                      fontWeight: 'bold', 
                      color: '#EA5D5D',
                      fontSize: '3rem'
                    }}>
                      6
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Typography variant="body1" sx={{ 
              mt: 2, 
              fontStyle: 'italic', 
              textAlign: 'right',
              color: '#2E3A59'
            }}>
              Showing {filteredSchedules.length} upcoming schedules.
            </Typography>
          </Paper>

          <Box sx={{ 
            mt: 4, 
            textAlign: 'center', 
            pt: 3,
            borderTop: '1px solid rgba(255,255,255,0.2)',
            color: 'white'
          }}>
            <Typography variant="body1">
              © 2025 AidTrack
            </Typography>
          </Box>
        </Container>
      </Box>
    </LocalizationProvider>
  );
};

export default SchedulePage;