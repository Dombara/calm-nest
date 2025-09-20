import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Paper,
  useTheme,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Headphones as HeadphonesIcon,
  MusicNote as MusicIcon,
} from '@mui/icons-material';

const AudioTherapy = () => {
  const theme = useTheme();

  const audioCategories = [
    {
      title: 'Nature Sounds',
      description: 'Calming sounds from nature to help you relax',
      icon: <MusicIcon />,
      items: [
        { name: 'Rain Sounds', duration: '10:00' },
        { name: 'Ocean Waves', duration: '15:00' },
        { name: 'Forest Birds', duration: '12:00' },
        { name: 'Thunder Storm', duration: '8:00' },
      ],
    },
    {
      title: 'Meditation Music',
      description: 'Peaceful music for meditation and mindfulness',
      icon: <HeadphonesIcon />,
      items: [
        { name: 'Deep Meditation', duration: '20:00' },
        { name: 'Zen Garden', duration: '25:00' },
        { name: 'Tibetan Bowls', duration: '18:00' },
        { name: 'Ambient Peace', duration: '30:00' },
      ],
    },
    {
      title: 'Motivational Podcasts',
      description: 'Inspiring talks and stories to uplift your mood',
      icon: <PlayIcon />,
      items: [
        { name: 'Daily Motivation', duration: '22:00' },
        { name: 'Success Stories', duration: '35:00' },
        { name: 'Mindset Shift', duration: '28:00' },
        { name: 'Inner Strength', duration: '24:00' },
      ],
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Paper
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            p: 6,
            borderRadius: 4,
            mb: 6,
            textAlign: 'center',
          }}
        >
          <HeadphonesIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Audio Therapy
          </Typography>
          <Typography variant="h5" sx={{ maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}>
            Listening to music & other audio files often enlightens our mood and helps reduce stress
          </Typography>
        </Paper>

        {/* Introduction */}
        <Paper sx={{ p: 4, mb: 6, borderRadius: 4 }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3, color: 'primary.main' }}>
            How Audio Therapy Works
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.8 }}>
            Audio therapy uses sound and music to improve mental health and well-being. It can help reduce anxiety, 
            improve mood, and promote relaxation. Research shows that listening to calming music can lower cortisol 
            levels and reduce stress.
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
            Choose from our carefully curated collection of nature sounds, meditation music, and motivational content 
            to find what works best for you.
          </Typography>
        </Paper>

        {/* Audio Categories */}
        <Grid container spacing={4}>
          {audioCategories.map((category, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      mb: 2,
                      color: 'primary.main',
                    }}
                  >
                    {category.icon}
                    <Typography variant="h5" component="h3" sx={{ ml: 1, fontWeight: 600 }}>
                      {category.title}
                    </Typography>
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                    {category.description}
                  </Typography>

                  {/* Audio Items */}
                  <Box sx={{ mb: 3 }}>
                    {category.items.map((item, itemIndex) => (
                      <Box
                        key={itemIndex}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          p: 2,
                          mb: 1,
                          backgroundColor: 'grey.50',
                          borderRadius: 2,
                          cursor: 'pointer',
                          transition: 'background-color 0.3s ease',
                          '&:hover': {
                            backgroundColor: 'primary.light',
                          },
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <PlayIcon sx={{ color: 'primary.main', mr: 1 }} />
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {item.name}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                          {item.duration}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    startIcon={<PlayIcon />}
                    sx={{
                      backgroundColor: theme.palette.primary.main,
                      '&:hover': {
                        backgroundColor: theme.palette.primary.dark,
                      },
                    }}
                  >
                    Play Collection
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Tips Section */}
        <Paper sx={{ p: 4, mt: 6, borderRadius: 4, backgroundColor: 'primary.light' }}>
          <Typography variant="h4" component="h2" sx={{ mb: 3, color: 'primary.dark' }}>
            Tips for Audio Therapy
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                Create the Right Environment
              </Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                Find a quiet, comfortable space where you won't be disturbed. Use good quality headphones 
                for the best experience.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                Practice Regularly
              </Typography>
              <Typography variant="body2" sx={{ mb: 3 }}>
                Set aside 15-30 minutes daily for audio therapy. Consistency is key to experiencing 
                the full benefits.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                Focus on Breathing
              </Typography>
              <Typography variant="body2">
                While listening, focus on your breath. Take slow, deep breaths to enhance the 
                relaxation effect.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                Choose What Resonates
              </Typography>
              <Typography variant="body2">
                Different sounds work for different people. Experiment to find what helps you 
                feel most relaxed and peaceful.
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default AudioTherapy;