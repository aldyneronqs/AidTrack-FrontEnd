import * as React from 'react';
import {   AppBar,   Toolbar,   Typography,   Button,   Box,   IconButton,   Menu,   MenuItem,   InputBase,   Badge,   alpha,   styled,   Card,   CardMedia,   MobileStepper,   Avatar,   Divider,  Grid,  Paper} from '@mui/material';
import {   Search as SearchIcon,   Notifications as NotificationsIcon,   Menu as MenuIcon,   KeyboardArrowLeft,   KeyboardArrowRight,   FormatQuote} from '@mui/icons-material';
import reliefgoods from "../assets/images/reliefgoods.jpg";
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

// Styled components for search bar
const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

interface PartnerCardProps {
  name: string;
  fullName: string;
  subText?: string;
  logoColor: string;
}

const PartnerCard = ({ name, fullName, subText, logoColor }: PartnerCardProps) => (
  <Card sx={{ 
    p: 2,
    width: '100%',
    maxWidth: '250px',
    height: '100%',
    minHeight: '150px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    boxShadow: 3,
    transition: 'transform 0.3s',
    '&:hover': {
      transform: 'scale(1.05)',
      boxShadow: 6
    }
  }}>
    <Box sx={{
      width: 60,
      height: 60,
      borderRadius: '50%',
      bgcolor: logoColor,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: 'bold',
      mb: 2
    }}>
      {name.split(' ')[0].charAt(0)}
    </Box>
    
    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
      {name}
    </Typography>
    <Typography variant="body2" sx={{ mb: 0.5 }}>
      {fullName}
    </Typography>
    {subText && (
      <Typography variant="caption" sx={{ fontStyle: 'italic' }}>
        {subText}
      </Typography>
    )}
  </Card>
);

interface SponsorCardProps {
  name: string;
  tagline?: string;
  description: string;
}

const SponsorCard = ({ name, tagline, description }: SponsorCardProps) => (
  <Card sx={{ 
    p: 3,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
    boxShadow: 2,
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: 4
    }
  }}>
    <Box sx={{
      borderLeft: '4px solid #EA5D5D',
      pl: 2,
      mb: 2
    }}>
      <Typography variant="h6" sx={{ 
        fontWeight: 'bold',
        color: 'text.primary'
      }}>
        {name}
      </Typography>
      {tagline && (
        <Typography variant="body2" sx={{ 
          fontStyle: 'italic',
          color: 'text.secondary'
        }}>
          {tagline}
        </Typography>
      )}
    </Box>
    
    <Typography variant="body1" sx={{ 
      mb: 3,
      color: 'text.secondary',
      flexGrow: 1
    }}>
      {description}
    </Typography>
    
    <Box sx={{
      textAlign: 'right',
      mt: 'auto'
    }}>
      <Button 
        variant="text" 
        endIcon={<KeyboardArrowRight />}
        sx={{
          color: '#EA5D5D',
          '&:hover': {
            backgroundColor: 'rgba(234, 93, 93, 0.08)'
          }
        }}
      >
        More Info
      </Button>
    </Box>
  </Card>
);

interface TestimonialCardProps {
  quote: string;
  author: string;
  position: string;
  organization: string;
}

const TestimonialCard = ({ quote, author, position, organization }: TestimonialCardProps) => (
  <Card sx={{
    p: 3,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    boxShadow: 'none',
    border: '1px solid #e0e0e0',
    borderRadius: 2,
    '&:hover': {
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    }
  }}>
    <FormatQuote sx={{
      color: '#EA5D5D',
      fontSize: 40,
      opacity: 0.2,
      position: 'absolute',
      top: 10,
      left: 10
    }} />
    <Typography variant="body1" sx={{
      mb: 3,
      fontStyle: 'italic',
      fontSize: '1.1rem',
      position: 'relative',
      zIndex: 1
    }}>
      {quote}
    </Typography>
    <Divider sx={{ my: 2 }} />
    <Box sx={{ display: 'flex', alignItems: 'center', mt: 'auto' }}>
      <Avatar sx={{ 
        bgcolor: '#EA5D5D',
        width: 56,
        height: 56,
        mr: 2
      }}>
        {author.split(' ').map(n => n[0]).join('')}
      </Avatar>
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          {author}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {position}, {organization}
        </Typography>
      </Box>
    </Box>
  </Card>
);

interface AnnouncementCardProps {
  title: string;
  category: string;
  content: string;
  date: string;
  isFeatured?: boolean;
}

const AnnouncementCard = ({ 
  title, 
  category, 
  content, 
  date, 
  isFeatured = false 
}: AnnouncementCardProps) => (
  <Card sx={{ 
    p: 3,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
    boxShadow: 2,
    borderLeft: isFeatured ? '4px solid #EA5D5D' : '4px solid #1976D2',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: 4
    }
  }}>
    <Typography variant="overline" sx={{ 
      color: isFeatured ? '#EA5D5D' : '#1976D2',
      fontWeight: 'bold',
      mb: 1
    }}>
      {category}
    </Typography>
    
    <Typography variant="h6" sx={{ 
      fontWeight: 'bold',
      mb: 2,
      color: 'text.primary'
    }}>
      {title}
    </Typography>
    
    <Typography variant="body1" sx={{ 
      mb: 3,
      color: 'text.secondary',
      flexGrow: 1
    }}>
      {content}
    </Typography>
    
    <Box sx={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      mt: 'auto'
    }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        {date}
      </Typography>
      <Button 
        variant="text" 
        size="small"
        endIcon={<KeyboardArrowRight />}
        sx={{
          color: isFeatured ? '#EA5D5D' : '#1976D2',
          '&:hover': {
            backgroundColor: isFeatured ? 'rgba(234, 93, 93, 0.08)' : 'rgba(25, 118, 210, 0.08)'
          }
        }}
      >
        More Info
      </Button>
    </Box>
  </Card>
);

interface UpdateCardProps {
  title: string;
  source: string;
  content: string;
  date?: string;
  isFeatured?: boolean;
}

const UpdateCard = ({ 
  title, 
  source, 
  content, 
  date, 
  isFeatured = false 
}: UpdateCardProps) => (
  <Card sx={{ 
    p: 2,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
    boxShadow: 1,
    borderLeft: isFeatured ? '3px solid #EA5D5D' : '3px solid #1976D2',
    transition: 'all 0.2s ease',
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: 2
    }
  }}>
    {isFeatured && (
      <Typography variant="overline" sx={{ 
        fontSize: '0.65rem',
        color: '#EA5D5D',
        fontWeight: 'bold',
        mb: 0.5
      }}>
        Featured
      </Typography>
    )}
    
    <Typography variant="subtitle1" sx={{ 
      fontSize: '0.9rem',
      fontWeight: 'bold',
      mb: 1,
      color: 'text.primary',
      lineHeight: 1.2
    }}>
      {title}
    </Typography>
    
    <Typography variant="caption" sx={{ 
      mb: 1,
      color: 'text.secondary',
      fontStyle: 'italic',
      display: 'block'
    }}>
      {source}
    </Typography>
    
    <Typography variant="body2" sx={{ 
      fontSize: '0.8rem',
      mb: 2,
      color: 'text.secondary',
      flexGrow: 1
    }}>
      {content}
    </Typography>
    
    <Box sx={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      mt: 'auto'
    }}>
      {date && (
        <Typography variant="caption" sx={{ 
          fontSize: '0.7rem',
          color: 'text.secondary' 
        }}>
          {date}
        </Typography>
      )}
      <Button 
        variant="text" 
        size="small"
        endIcon={<KeyboardArrowRight sx={{ fontSize: '1rem' }} />}
        sx={{
          fontSize: '0.7rem',
          color: isFeatured ? '#EA5D5D' : '#1976D2',
          '&:hover': {
            backgroundColor: isFeatured ? 'rgba(234, 93, 93, 0.08)' : 'rgba(25, 118, 210, 0.08)'
          }
        }}
      >
        More Info
      </Button>
    </Box>
  </Card>
);

export default function HomePage() {
  // Authentication hooks
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Navbar state
  const [mobileMenuAnchor, setMobileMenuAnchor] = React.useState<null | HTMLElement>(null);
  const [notificationCount] = React.useState(0);

  // Carousel state
  const [activeStep, setActiveStep] = React.useState(0);
  const maxSteps = 3;

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleNext = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => (prevActiveStep - 1 + maxSteps) % maxSteps);
  };

  // Carousel content
  const carouselItems = [
    {
      title: "Relief Goods from",
      subtitle: "the Municipality of Santo Tomas",
      image: reliefgoods,
      description: "",
      alt: "Relief goods distribution"
    },
    {
      title: "Community Support",
      subtitle: "Local Assistance Programs",
      image: reliefgoods,
      description: "HELPING HANDS",
      alt: "Community support activities"
    },
    {
      title: "Food Distribution",
      subtitle: "Weekly Relief Operations",
      image: reliefgoods,
      description: "COMMUNITY CARE",
      alt: "Food package distribution"
    }
  ];

  // Featured Partners data
  const partners = [
    {
      name: "OCRS",
      fullName: "CATHOLIC RELIEF SERVICES",
      logoColor: "#EA5D5D"
    },
    {
      name: "Caritas",
      fullName: "Philippines",
      logoColor: "#2E7D32"
    },
    {
      name: "care",
      fullName: "PHILIPPINES",
      logoColor: "#D32F2F"
    },
    {
      name: "RELIEF",
      fullName: "INTERNATIONAL",
      logoColor: "#1976D2"
    },
    {
      name: "pdrF",
      fullName: "PHILIPPINE DISASTER RESILIENCE FOUNDATION",
      logoColor: "#7B1FA2"
    },
    {
      name: "ANGAT",
      fullName: "BUHAY",
      logoColor: "#0288D1"
    },
    {
      name: "ABS@CBN",
      fullName: "FOUNDATION",
      subText: "In the Service of the Filipino",
      logoColor: "#E53935"
    },
    {
      name: "Save the",
      fullName: "Children",
      logoColor: "#FB8C00"
    },
    {
      name: "Social Action",
      fullName: "Center of Pampanga, Inc.",
      logoColor: "#5D4037"
    },
    {
      name: "Samaritan's",
      fullName: "Purse",
      subText: "INTERNATIONAL RELIEF",
      logoColor: "#C2185B"
    }
  ];

  // Valued Sponsors data
  const sponsors = [
    {
      name: "AID FOUNDATION",
      tagline: "Rapid Reach",
      description: "Promotes equal access to food, shelter, and aid for all affected families and individuals."
    },
    {
      name: "RapidReach Logistics",
      tagline: "COMPASSIONATE",
      description: "Delivers life-saving supplies quickly and safely to emergency zones across the country."
    },
    {
      name: "Compassionate Hearts Network",
      description: "Offers psychosocial support and care for communities dealing with trauma and loss."
    },
    {
      name: "EcoRelief Alliance",
      description: "Leads climate-conscious recovery projects to restore safe, green living conditions."
    },
    {
      name: "Urban Uplift Group",
      description: "Focuses on rebuilding homes, roads, and schools in severely impacted urban areas."
    },
    {
      name: "EmpowerU Foundation",
      description: "Funds training and livelihood programs to help families recover and rebuild faster."
    },
    {
      name: "Youth Forward Trust",
      description: "Provides learning and leadership programs for youth affected by disaster."
    },
    {
      name: "Global Relief Connect",
      description: "Connects local and international partners for coordinated and long-term relief."
    },
    {
      name: "Builders for Better Futures",
      description: "Constructs durable shelters in partnership with local builders and engineers."
    },
    {
      name: "Safetlaven Solutions",
      description: "Designs flexible shelter units that provide safe, private space for displaced people."
    },
    {
      name: "Lifeline Supply Group",
      description: "Supplies essential items like water, food, and hygiene kits to remote locations."
    },
    {
      name: "Harvest Hope Initiative",
      description: "Supports farm recovery and food production to prevent long-term hunger."
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      quote: "Together, we make sure no one is left behind. Relief is a right, not a privilege.",
      author: "Angela Ramos",
      position: "CEO",
      organization: "Aid for All Foundation"
    },
    {
      quote: "Quick response can mean the world. That's why speed and care go hand in hand.",
      author: "Daniel Lee",
      position: "Operations Lead",
      organization: "RapidReach Logistics"
    },
    {
      quote: "Healing begins with compassion. We are here to listen, care, and walk with you.",
      author: "Dr. Hannah Cruz",
      position: "Director",
      organization: "Compassionate Heart's Network"
    },
    {
      quote: "Every structure we rebuild is a symbol of hope, strength, and shared resilience.",
      author: "Lena Torres",
      position: "Site Coordinator",
      organization: "Urban Uplift Group"
    },
    {
      quote: "Recovery is more than aid. It's about giving people the tools to rise again.",
      author: "Rebecca Nguyen",
      position: "Executive Director",
      organization: "Empowerful Foundation"
    },
    {
      quote: "A safe place is the first step to healing. Shelter is more than a roof it's peace.",
      author: "Tom Velasco",
      position: "Innovation Lead",
      organization: "SafeHaven Solutions"
    }
  ];

  // Announcements data
  const announcements = [
    {
      title: "Urgent Weather Advisory: Typhoon DANAS",
      category: "Featured",
      content: "SYNOPSIS: Trough of Tropical Storm affecting Extreme Northern Luzon. Southwest Monsoon affecting the rest of the country. Prepare for heavy rainfall and strong winds. Secure your homes and follow local emergency instructions. Stay updated with advisories from PAGASA.",
      date: "July 6, 2025",
      isFeatured: true
    },
    {
      title: "PAGASA Warns of Hotter Dry Seasons",
      category: "Featured",
      content: "PAGASA reported that the country will continue to experience hotter dry seasons due to the worsening effects of climate change. The agency advised local governments to prepare water conservation measures and raise awareness about heat-related health risks.",
      date: "August 18, 2025",
      isFeatured: true
    },
    {
      title: "Rising Sea Levels Threaten Coastal Towns",
      category: "Featured",
      content: "Experts warned that sea level rise is already affecting several coastal areas in the Philippines, leading to more frequent flooding and shoreline erosion. Communities are urged to strengthen climate adaptation strategies and disaster preparedness.",
      date: "August 18, 2025",
      isFeatured: true
    },
  ];
  

  // Updates data
  const updates = [
    {
      title: "CCC welcomes P1-5B funding from France to accelerate PH climate resilience",
      source: "Climate Change Commission",
      content: "Funding will support low-carbon development initiatives across the country.",
      date: "July 10, 2025",
      isFeatured: true
    },
    {
      title: "Military, USAID Continue Relief Efforts in Philippines",
      source: "U.S. Embassy in the Philippines",
      content: "The duration and extent of U.S. military support will depend on the request from the government of the Philippines.",
      date: "July 9, 2025"
    },
    {
      title: "State of climate change 2025",
      source: "PHILIPPINE DAILY INQUIRER",
      content: "The Philippine Disaster Resilience Foundation recently conducted its 2nd annual State of Climate Change Forum.",
      date: "July 8, 2025"
    },
    {
      title: "Philippine Central Bank Proposes Formalising Bank Disaster Relief",
      source: "Bangko Sentral ng Pilipinas",
      content: "The support aims to enhance banks' ability to recover and continue providing timely financial services to their clients.",
      date: "July 7, 2025"
    },
    {
      title: "Urgent Weather Advisory: Typhoon DANAS",
      source: "PAGASA",
      content: "SYNOPSIS: Trough of Tropical Storm affecting Extreme Northern Luzon. Southwest Monsoon affecting the rest of the country. Prepare for heavy rainfall and strong winds.",
      date: "July 6, 2025",
      isFeatured: true
    },
    {
      title: "U.S Marines Deliver Emergency Relief to Philippines",
      source: "U.S. Marine Corps",
      content: "CAMP COURTNEY, OKINAWA, Japan - At the request of the Government of the Republic of the Philippines.",
      date: "July 5, 2025"
    },
    {
      title: "Responding to Crisis: Rapid Flood Relief in the Philippines",
      source: "International Red Cross",
      content: "When the rain started pouring hard on May 14th, 70-year-old Lambaho from Barangay Babaharan did not think much of it.",
      date: "July 4, 2025"
    },
    {
      title: "PH Gov't Brings Relief Goods for Filipino Communities",
      source: "DFA Philippines",
      content: "Medical Supplies for Lebanese Beneficiaries. BERUT 26 September 2020",
      date: "July 3, 2025"
    }
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <AppBar sx={{ backgroundColor: '#EA5D5D' }}>
        <Toolbar sx={{ position: 'relative' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', position: 'absolute', left: 16 }}>
            Aid Track
          </Typography>

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            flexGrow: 1,
            px: 1,
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            <Search>
              <SearchIconWrapper>
                <SearchIcon />
              </SearchIconWrapper>
              <StyledInputBase
                placeholder="Search..."
                inputProps={{ 'aria-label': 'search' }}
              />
            </Search>
          </Box>

          <Box sx={{ 
          display: { xs: 'none', md: 'flex' },
          position: 'absolute',
          right: 16,
          gap: 1,
          alignItems: 'center'
        }}>
          <Button color="inherit" onClick={() => navigate('/')}>HOME</Button>
          <Button color="inherit" onClick={() => navigate('/schedules')}>SCHEDULES</Button>
          <Button color="inherit" onClick={() => navigate('/report-dashboard')}>REPORT DASHBOARD</Button>
          <Button color="inherit" onClick={() => navigate('/qr-verify')}>ELIGIBILITY CHECKER</Button>
          
          {user ? (
            <>
              <Button 
                color="inherit" 
                onClick={() => {
                  logout();
                  enqueueSnackbar('Logged out successfully', { 
                    variant: 'info',
                    anchorOrigin: {
                      vertical: 'top',
                      horizontal: 'right'
                    }
                  });
                }}
                sx={{ ml: 2 }}
              >
                LOG OUT
              </Button>
            </>
          ) : (
            <Button 
              color="inherit" 
              onClick={() => navigate('/login')}
              sx={{ ml: 2 }}
            >
              LOG IN
            </Button>
          )}
          
          <IconButton color="inherit" sx={{ ml: 1 }}>
            <Badge badgeContent={notificationCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Box>

          <IconButton
            color="inherit"
            sx={{ display: { md: 'none' }, position: 'absolute', right: 16 }}
            onClick={handleMobileMenuOpen}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Menu */}
      <Menu
          anchorEl={mobileMenuAnchor}
          open={Boolean(mobileMenuAnchor)}
          onClose={handleMobileMenuClose}
        >
          <MenuItem onClick={handleMobileMenuClose}>HOME</MenuItem>
          <MenuItem onClick={handleMobileMenuClose}>SCHEDULES</MenuItem>
          <MenuItem onClick={handleMobileMenuClose}>REPORT DASHBOARD</MenuItem>
          <MenuItem onClick={() => {handleMobileMenuClose();navigate('/qr-verify');}}>ELIGIBILITY CHECKER</MenuItem>
          {user ? (
            <MenuItem onClick={() => {
              handleMobileMenuClose();
              logout();
            }}>
              LOG OUT
            </MenuItem>
          ) : (
            <MenuItem onClick={() => {
              handleMobileMenuClose();
              navigate('/login');
            }}>
              LOG IN
            </MenuItem>
          )}
          <MenuItem sx={{ display: 'flex', alignItems: 'center' }}>
            <Badge badgeContent={notificationCount} color="error" sx={{ mr: 2 }}>
              <NotificationsIcon fontSize="small" />
            </Badge>
            Notifications
          </MenuItem>
        </Menu>

      {/* Carousel */}
      <Box sx={{ 
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        height: '80vh'
      }}>
        {carouselItems.map((item, index) => (
          <Box 
            key={index}
            sx={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              display: activeStep === index ? 'block' : 'none',
              transition: 'opacity 0.5s ease'
            }}
          >
            <CardMedia
              component="img"
              image={item.image}
              alt={item.alt}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            <Box sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              bgcolor: 'rgba(0, 0, 0, 0.5)',
              color: 'white',
              p: 3,
              textAlign: 'center'
            }}>
              <Typography variant="h4" component="div">
                {item.title}
              </Typography>
              <Typography variant="h5" component="div">
                {item.subtitle}
              </Typography>
            </Box>
          </Box>
        ))}

        <Box sx={{
          position: 'absolute',
          top: '50%',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          px: 2
        }}>
          <IconButton 
            onClick={handleBack}
            sx={{ 
              color: 'white',
              bgcolor: 'rgba(0,0,0,0.5)',
              '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' }
            }}
          >
            <KeyboardArrowLeft fontSize="large" />
          </IconButton>
          <IconButton 
            onClick={handleNext}
            sx={{ 
              color: 'white',
              bgcolor: 'rgba(0,0,0,0.5)',
              '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' }
            }}
          >
            <KeyboardArrowRight fontSize="large" />
          </IconButton>
        </Box>

        <MobileStepper
          steps={maxSteps}
          position="static"
          activeStep={activeStep}
          sx={{ 
            justifyContent: 'center',
            bgcolor: 'transparent',
            position: 'absolute',
            bottom: 16,
            left: 0,
            right: 0
          }}
          nextButton={null}
          backButton={null}
        />
      </Box>

      {/* Important Announcements Section */}
      <Box sx={{ 
        px: { xs: 2, md: 8 },
        py: 6,
        backgroundColor: '#fff8f8',
        textAlign: 'center'
      }}>
        <Typography variant="h4" component="h2" sx={{ 
          fontWeight: 'bold',
          mb: 1,
          color: 'text.primary'
        }}>
          Important Announcements
        </Typography>
        <Typography variant="body1" sx={{ 
          mb: 4,
          color: 'text.secondary',
          maxWidth: '800px',
          mx: 'auto'
        }}>
          Stay informed with the latest updates and emergency advisories.
        </Typography>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { 
            xs: '1fr', 
            md: 'repeat(2, 1fr)', 
            lg: 'repeat(3, 1fr)' 
          },
          gap: 3,
          maxWidth: '1400px',
          mx: 'auto'
        }}>
          {announcements.map((announcement, index) => (
            <AnnouncementCard
              key={index}
              title={announcement.title}
              category={announcement.category}
              content={announcement.content}
              date={announcement.date}
              isFeatured={announcement.isFeatured}
            />
          ))}
        </Box>
      </Box>

      {/* Latest Updates Section - Compact Version */}
      <Box sx={{ 
        px: { xs: 2, md: 8 },
        py: 4,
        backgroundColor: 'white',
        textAlign: 'center'
      }}>
        <Typography variant="h4" component="h2" sx={{ 
          fontWeight: 'bold',
          mb: 1,
          color: 'text.primary'
        }}>
          Latest Updates
        </Typography>
        <Typography variant="body1" sx={{ 
          mb: 3,
          color: 'text.secondary',
          maxWidth: '800px',
          mx: 'auto'
        }}>
          Recent news and developments in relief efforts and disaster response.
        </Typography>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { 
            xs: '1fr', 
            sm: 'repeat(2, 1fr)', 
            lg: 'repeat(4, 1fr)' 
          },
          gap: 2,
          maxWidth: '1600px',
          mx: 'auto'
        }}>
          {updates.map((update, index) => (
            <UpdateCard
              key={index}
              title={update.title}
              source={update.source}
              content={update.content}
              date={update.date}
              isFeatured={update.isFeatured}
            />
          ))}
        </Box>
      </Box>

      {/* Featured Partners Section */}
      <Box sx={{ 
        px: { xs: 2, md: 8 },
        py: 6,
        backgroundColor: 'white',
        textAlign: 'center'
      }}>
        <Typography variant="h4" component="h2" sx={{ 
          fontWeight: 'bold',
          mb: 1,
          color: 'text.primary'
        }}>
          Featured Partners
        </Typography>
        <Typography variant="body1" sx={{ 
          mb: 4,
          color: 'text.secondary',
          maxWidth: '600px',
          mx: 'auto'
        }}>
          Highlighting organizations and persons leading the way in humanitarian support.
        </Typography>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { 
            xs: 'repeat(2, 1fr)', 
            sm: 'repeat(3, 1fr)', 
            md: 'repeat(4, 1fr)' 
          },
          gap: 3,
          alignItems: 'center',
          justifyItems: 'center',
          maxWidth: '1200px',
          mx: 'auto'
        }}>
          {partners.map((partner, index) => (
            <PartnerCard
              key={index}
              name={partner.name}
              fullName={partner.fullName}
              subText={partner.subText}
              logoColor={partner.logoColor}
            />
          ))}
        </Box>
      </Box>

      {/* Our Valued Sponsors Section */}
      <Box sx={{ 
        px: { xs: 2, md: 8 },
        py: 6,
        backgroundColor: '#f5f5f5',
        textAlign: 'center'
      }}>
        <Typography variant="h4" component="h2" sx={{ 
          fontWeight: 'bold',
          mb: 1,
          color: 'text.primary'
        }}>
          Our Valued Sponsors
        </Typography>
        <Typography variant="body1" sx={{ 
          mb: 4,
          color: 'text.secondary',
          maxWidth: '600px',
          mx: 'auto'
        }}>
          A diverse group of organizations making our relief efforts possible.
        </Typography>

        <Typography variant="h6" sx={{
          mb: 4,
          fontStyle: 'italic',
          color: '#EA5D5D'
        }}>
          Thank You For The Support And Kindness
        </Typography>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { 
            xs: '1fr', 
            sm: 'repeat(2, 1fr)', 
            md: 'repeat(3, 1fr)' 
          },
          gap: 3,
          maxWidth: '1400px',
          mx: 'auto'
        }}>
          {sponsors.map((sponsor, index) => (
            <SponsorCard
              key={index}
              name={sponsor.name}
              tagline={sponsor.tagline}
              description={sponsor.description}
            />
          ))}
        </Box>
      </Box>

      {/* Words of Hope and Solidarity Section */}
      <Box sx={{ 
        px: { xs: 2, md: 8 },
        py: 6,
        backgroundColor: 'white',
        textAlign: 'center'
      }}>
        <Typography variant="h4" component="h2" sx={{ 
          fontWeight: 'bold',
          mb: 1,
          color: 'text.primary'
        }}>
          Words of Hope and Solidarity
        </Typography>
        <Typography variant="body1" sx={{ 
          mb: 4,
          color: 'text.secondary',
          maxWidth: '800px',
          mx: 'auto'
        }}>
          Inspiring messages from our partners and community leaders, reinforcing our collective strength.
        </Typography>

        <Box sx={{
          display: 'grid',
          gridTemplateColumns: { 
            xs: '1fr', 
            sm: 'repeat(2, 1fr)', 
            lg: 'repeat(3, 1fr)' 
          },
          gap: 3,
          maxWidth: '1400px',
          mx: 'auto'
        }}>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              position={testimonial.position}
              organization={testimonial.organization}
            />
          ))}
        </Box>
      </Box>

      {/* Emergency Hotlines Section */}
      <Box sx={{ 
        px: { xs: 2, md: 8 },
        py: 6,
        textAlign: 'center'
      }}>
        <Typography variant="h4" component="h2" sx={{ 
          fontWeight: 'bold',
          mb: 4,
          color: 'text.primary'
        }}>
          Emergency Hotlines Pampanga
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" component="h3" sx={{ 
                fontWeight: 'bold',
                mb: 2,
                color: 'primary.main'
              }}>
                CDRRMO
              </Typography>
              <Box sx={{ textAlign: 'left', pl: 2 }}>
                <Typography>0917-547-5245</Typography>
                <Typography>0999-882-7761</Typography>
                <Typography>0925-550-2561</Typography>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" component="h3" sx={{ 
                fontWeight: 'bold',
                mb: 2,
                color: 'error.main'
              }}>
                BFP
              </Typography>
              <Typography sx={{ textAlign: 'left', pl: 2 }}>961-2313</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" component="h3" sx={{ 
                fontWeight: 'bold',
                mb: 2,
                color: 'secondary.main'
              }}>
                PNP
              </Typography>
              <Typography sx={{ textAlign: 'left', pl: 2 }}>402-5475</Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" component="h3" sx={{ 
                fontWeight: 'bold',
                mb: 2,
                color: 'success.main'
              }}>
                PDRRMO
              </Typography>
              <Box sx={{ textAlign: 'left', pl: 2 }}>
                <Typography>(045) 455-0278</Typography>
                <Typography>(045) 435-3211</Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body1" sx={{ 
            fontStyle: 'italic',
            fontWeight: 500,
            color: 'text.secondary'
          }}>
            Available 24/7
          </Typography>
        </Box>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ 
        py: 3,
        px: 2,
        mt: 'auto',
        color: 'black',
        backgroundColor: '#f5f5f5',
        textAlign: 'center'
      }}>
        <Typography variant="body1">
          © {new Date().getFullYear()} AidTrack. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}