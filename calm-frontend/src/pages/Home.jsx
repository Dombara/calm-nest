import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Avatar,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  Paper
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Lightbulb as LightbulbIcon
} from '@mui/icons-material';
import Typed from 'typed.js';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Home = () => {
  const theme = useTheme();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });

    // Initialize Typed.js
    const typed = new Typed('.auto-type', {
      strings: ['The one-step solution to get relief from your stress. Live a stress-free life!'],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const services = [
    {
      title: 'Audio Therapy',
      description: 'Listening to music & other audio files often enlightens our mood.',
      image: '/images/audio.png',
      path: 'https://open.spotify.com/playlist/37i9dQZF1DWXe9gFZP0gtP',
      external: true,
    },
    {
      title: 'Reading Therapy',
      description: 'Motivational quotes and books can help us to divert and change our mood.',
      image: '/images/reading.png',
      path: '/reading-therapy',
    },
    {
      title: 'Yoga Therapy',
      description: 'Yoga and exercise plays a very important role in our lives.',
      image: '/images/yoga.png',
      path: 'https://www.youtube.com/playlist?list=PLvjNn6ZrG7KEbk-DZm8Pu3HPFvdPt3lhO',
      external: true,
    },
    {
      title: 'Laughing Therapy',
      description: 'Laughing is the only medicine which refreshes our mind.',
      image: '/images/laughing.png',
      path: 'https://www.youtube.com/playlist?list=PLvjNn6ZrG7KHCcON4z1-Lc9DzFH8v-QFN',
      external: true,
    },
    {
      title: 'Talking Therapy',
      description: 'A quick short conversation can often bring smile to our face.',
      image: '/images/talking.png',
      path: '/talking-therapy',
    },
    {
      title: 'Child Therapy',
      description: 'Children make us forget about worries with their innocence.',
      image: '/images/child.jpg',
      path: '/child-therapy',
    },
    {
      title: 'Spiritual Therapy',
      description: 'Helps you to become more mindful in your thinking.',
      image: '/images/spiritualtherapy.jpg',
      path: 'https://www.headspace.com/meditation',
      external: true,
    },
    {
      title: 'Special Therapy',
      description: 'If you need special attention and help from us.',
      image: '/images/specialtherapy.jpg',
      path: '/special-therapy',
    },
  ];

  const teamMembers = [
    {
      name: 'Soumyadeep Dhali',
      role: 'Member',
      image: '/images/soumyadeep.jpg',
      link: 'https://soumyadeep.bio.link',
    },
    {
      name: 'Susmita Dey',
      role: 'Head of The Team',
      image: '/images/susmita.jpg',
      link: 'https://bio.link/susmitadey',
    },
    {
      name: 'Chaitri Saha Chowdhury',
      role: 'Member',
      image: '/images/chaitri.jpg',
      link: 'https://bio.link/chaitri',
    },
    {
      name: 'Sasanka Kundu',
      role: 'Member',
      image: '/images/sasanka.jpg',
      link: 'https://bio.link/sasankakundu',
    },
  ];

  const testimonials = [
    {
      name: 'Mohit Namdev',
      image: '/images/Mohit.jpg',
      text: 'I\'ve explored all therapy pages, but my fav one was audio therapy. It have different calming & mood soothing sounds, there are also many podcasts as well. CalmNest website really helped me to get relief from my stress.',
    },
    {
      name: 'Vanshita Mathur',
      image: '/images/vanshita.jpg',
      text: 'I\'m really loving the laughing therapy and reading therapy pages. The standup videos present in the laughing therapy page cheer me up, and the quotes present in the reading therapy page are really motivating.',
    },
    {
      name: 'Shravani Kaware',
      image: '/images/Shravani Kaware.jpg',
      text: 'As a student, I love using this website, CalmNest is like having a personal therapist. Features and UI of the website is amazing and it really helped me to manage a lot of my anxiety and stress.',
    },
    {
      name: 'Kelvin Parmar',
      image: '/images/Kelvin Parmar.jpg',
      text: 'I\'m really liking Audio, Reading and Yoga therapy because it\'s helpful for me during studying time and last but not least Laughing therapy is also my favorite because whenever I am feeling lonely.',
    },
  ];

  const faqData = [
    {
      question: 'Who are we and what do we do?',
      answer: 'We are a team of open source contributors who have created this website "CalmNest" with the aim to provide a one step solution to get relief from stress. We hope that everyone can live a stress free life with the help of CalmNest.',
    },
    {
      question: 'What are the services we offer?',
      answer: 'We offer multiple services like: Audio Therapy, Reading Therapy, Yoga Therapy, Laughing Therapy, Talking Therapy, Child Therapy, Spiritual Therapy',
    },
    {
      question: 'How can you Contact Us?',
      answer: 'You can contact us via sukoon665@gmail.com',
    },
    {
      question: 'What is Reading Therapy?',
      answer: 'Reading therapy is a creative art therapy that uses literature to support good mental health and is a versatile and cost-effective treatment. It includes storytelling or the reading of specific texts.',
    },
    {
      question: 'What is Audio Therapy?',
      answer: 'Audio Therapy includes auditory and vibratory inputs which are used to influence a person\'s psychological state, includes sound healing, vibroacoustic sound therapy, music, and music therapy.',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: { xs: '80vh', sm: '90vh', md: '100vh' },
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography
                variant="h1"
                component="h1"
                sx={{
                  fontSize: { 
                    xs: '2rem', 
                    sm: '2.5rem', 
                    md: '3.5rem', 
                    lg: '4rem' 
                  },
                  fontWeight: 'bold',
                  mb: { xs: 2, md: 3 },
                  textAlign: { xs: 'center', md: 'left' },
                  lineHeight: { xs: 1.2, md: 1.1 },
                }}
                data-aos="fade-right"
              >
                Welcome to CALMNEST
              </Typography>
              <Box 
                sx={{ 
                  minHeight: { xs: '80px', sm: '100px', md: '120px' }, 
                  mb: { xs: 3, md: 4 },
                  textAlign: { xs: 'center', md: 'left' },
                }} 
                data-aos="fade-left"
              >
                <Typography 
                  variant="h4" 
                  component="div" 
                  className="auto-type"
                  sx={{
                    fontSize: { 
                      xs: '1.2rem', 
                      sm: '1.5rem', 
                      md: '2rem', 
                      lg: '2.2rem' 
                    },
                    lineHeight: 1.4,
                  }}
                >
                  The one-step solution to get relief from your stress. Live a stress-free life!
                </Typography>
              </Box>
              <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                <Button
                  component={Link}
                  to="#services"
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: theme.palette.secondary.main,
                    color: theme.palette.primary.dark,
                    fontWeight: 'bold',
                    px: { xs: 3, md: 4 },
                    py: { xs: 1.5, md: 2 },
                    fontSize: { xs: '1rem', md: '1.2rem' },
                    borderRadius: 3,
                    '&:hover': {
                      backgroundColor: 'rgba(128, 247, 209, 0.8)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                  data-aos="fade-up"
                >
                  Explore Services
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  display: { xs: 'none', md: 'block' },
                  textAlign: 'center',
                }}
                data-aos="fade-left"
                data-aos-delay="300"
              >
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                  <Logo 
                    size="xlarge" 
                    variant="full"
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Services Section */}
      <Box id="services" sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            component="h2"
            align="center"
            sx={{ 
              mb: { xs: 4, md: 6 }, 
              color: 'primary.main',
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
              px: { xs: 2, sm: 0 },
            }}
          >
            Our Services
          </Typography>
          
          <Grid container spacing={{ xs: 3, sm: 4 }}>
            {services.map((service, index) => (
              <Grid item xs={12} sm={6} lg={4} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    mx: { xs: 2, sm: 0 },
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: theme.shadows[12],
                    },
                  }}
                  data-aos="zoom-in"
                  data-aos-duration="800"
                  data-aos-delay={index * 100}
                >
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      justifyContent: 'center', 
                      p: { xs: 2, sm: 3 } 
                    }}
                  >
                    <Avatar
                      src={service.image}
                      alt={service.title}
                      sx={{
                        width: { xs: 70, sm: 80 },
                        height: { xs: 70, sm: 80 },
                        border: `3px solid ${theme.palette.primary.light}`,
                      }}
                    />
                  </Box>
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: { xs: 2, sm: 3 } }}>
                    <Typography 
                      variant="h5" 
                      component="h3" 
                      sx={{ 
                        mb: 2, 
                        fontWeight: 600,
                        fontSize: { xs: '1.3rem', sm: '1.5rem' },
                      }}
                    >
                      {service.title}
                    </Typography>
                    <Typography 
                      variant="body1" 
                      color="text.secondary" 
                      sx={{ 
                        mb: 3,
                        fontSize: { xs: '0.9rem', sm: '1rem' },
                        lineHeight: 1.6,
                      }}
                    >
                      {service.description}
                    </Typography>
                    <Button
                      component={service.external ? 'a' : Link}
                      to={!service.external ? service.path : undefined}
                      href={service.external ? service.path : undefined}
                      target={service.external ? '_blank' : undefined}
                      rel={service.external ? 'noopener noreferrer' : undefined}
                      variant="contained"
                      fullWidth
                      sx={{
                        backgroundColor: theme.palette.primary.main,
                        py: { xs: 1, sm: 1.5 },
                        fontSize: { xs: '0.9rem', sm: '1rem' },
                        '&:hover': {
                          backgroundColor: theme.palette.primary.dark,
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    >
                      Let's Explore
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: 'background.paper' }}>
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h2"
            align="center"
            sx={{ 
              mb: { xs: 4, md: 6 }, 
              color: 'primary.main',
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
              px: { xs: 2, sm: 0 },
            }}
          >
            Frequently Asked Questions
          </Typography>
          
          <Box sx={{ px: { xs: 2, sm: 0 } }}>
            {faqData.map((faq, index) => (
              <Accordion
                key={index}
                sx={{
                  mb: 2,
                  '&:before': {
                    display: 'none',
                  },
                  boxShadow: theme.shadows[2],
                  borderRadius: 2,
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    backgroundColor: 'rgba(0, 162, 255, 0.05)',
                    '&.Mui-expanded': {
                      backgroundColor: 'rgba(0, 162, 255, 0.1)',
                    },
                    px: { xs: 2, sm: 3 },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
                    <LightbulbIcon 
                      color="primary" 
                      sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }}
                    />
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: { xs: '1rem', sm: '1.25rem' },
                        pr: 1,
                      }}
                    >
                      {faq.question}
                    </Typography>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ px: { xs: 2, sm: 3 } }}>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      lineHeight: 1.8,
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          backgroundColor: theme.palette.primary.dark,
          color: 'white',
          py: { xs: 4, md: 6 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 4 }}>
            <Grid item xs={12} md={4}>
              <Box 
                sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  mb: 2,
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  flexDirection: { xs: 'column', sm: 'row' },
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                <Logo 
                  size="large" 
                  variant="full"
                />
                <Box sx={{ ml: { xs: 0, sm: 2 }, mt: { xs: 1, sm: 0 } }}>
                  <Typography 
                    variant="body1"
                    sx={{ fontSize: { xs: '0.9rem', sm: '1rem' } }}
                  >
                    go stress free
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={8}>
              <Grid container spacing={{ xs: 3, sm: 4 }}>
                <Grid item xs={12} sm={4}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      mb: 2, 
                      fontWeight: 'bold',
                      textAlign: { xs: 'center', sm: 'left' },
                      fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    }}
                  >
                    ADDRESS
                  </Typography>
                  <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        mb: 1,
                        fontSize: { xs: '0.85rem', sm: '0.875rem' },
                      }}
                    >
                      West Bengal, India
                    </Typography>
                    <Typography 
                      variant="body2"
                      sx={{ fontSize: { xs: '0.85rem', sm: '0.875rem' } }}
                    >
                      <Box 
                        component="a" 
                        href="mailto:sukoon665@gmail.com" 
                        sx={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        sukoon665@gmail.com
                      </Box>
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      mb: 2, 
                      fontWeight: 'bold',
                      textAlign: { xs: 'center', sm: 'left' },
                      fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    }}
                  >
                    HOME
                  </Typography>
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: 1,
                      textAlign: { xs: 'center', sm: 'left' },
                    }}
                  >
                    <Typography 
                      variant="body2"
                      sx={{ fontSize: { xs: '0.85rem', sm: '0.875rem' } }}
                    >
                      <Box
                        component="a"
                        href="https://github.com/Susmita-Dey/Sukoon"
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        Contribute
                      </Box>
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      mb: 2, 
                      fontWeight: 'bold',
                      textAlign: { xs: 'center', sm: 'left' },
                      fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    }}
                  >
                    CONTACT
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      mt: { xs: 2, sm: 4 },
                      textAlign: { xs: 'center', sm: 'left' },
                      fontSize: { xs: '0.85rem', sm: '0.875rem' },
                    }}
                  >
                    Made with ❤ from India
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;