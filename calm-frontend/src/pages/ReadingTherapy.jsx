import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
} from '@mui/material';
import { MenuBook as BookIcon } from '@mui/icons-material';

const ReadingTherapy = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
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
          <BookIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Reading Therapy
          </Typography>
          <Typography variant="h5" sx={{ maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}>
            Motivational quotes and books can help us to divert and change our mood
          </Typography>
        </Paper>
        
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
            📚 Reading Therapy Content
          </Typography>
          
          {/* About Reading Therapy */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
              What is Reading Therapy?
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7 }}>
              Bibliotherapy (also referred to as book therapy, reading therapy, poetry therapy or therapeutic storytelling) 
              is a creative arts therapy that involves storytelling or the reading of specific texts. It uses an individual's 
              relationship to the content of books and poetry and other written words as therapy. Bibliotherapy partially 
              overlaps with, and is often combined with, writing therapy.
            </Typography>
          </Box>

          {/* Inspirational Articles */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
              📄 Inspirational Articles
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      The Best Way to Refresh Mind, Body & Soul
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                      Discover practical ways to rejuvenate yourself mentally, physically, and spiritually.
                    </Typography>
                    <Button 
                      variant="outlined" 
                      href="https://ahigherthought.com/the-best-way-to-refresh-mind-body-soul/" 
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                    >
                      Read Article
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Inspirational Stories with Moral
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                      Short inspirational stories that teach valuable life lessons and provide moral guidance.
                    </Typography>
                    <Button 
                      variant="outlined" 
                      href="https://www.developgoodhabits.com/inspirational-stories/" 
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                    >
                      Read Stories
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Short Inspirational Stories
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                      Bite-sized stories that pack powerful messages and inspire positive change.
                    </Typography>
                    <Button 
                      variant="outlined" 
                      href="https://www.whatsdannydoing.com/blog/short-inspirational-stories-with-a-moral" 
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                    >
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Art of Living Articles
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                      Interesting articles about spirituality, wellness, and conscious living.
                    </Typography>
                    <Button 
                      variant="outlined" 
                      href="https://theartofliving.com/interesting-articles/" 
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                    >
                      Explore
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Motivational Quotes */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
              💭 Motivational Quotes
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, backgroundColor: 'primary.light', borderLeft: '4px solid', borderColor: 'primary.main' }}>
                  <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
                    "The only way to do great work is to love what you do."
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'primary.dark', fontWeight: 'bold' }}>
                    - Steve Jobs
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, backgroundColor: 'secondary.light', borderLeft: '4px solid', borderColor: 'secondary.main' }}>
                  <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
                    "Life is what happens to you while you're busy making other plans."
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'secondary.dark', fontWeight: 'bold' }}>
                    - John Lennon
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, backgroundColor: 'success.light', borderLeft: '4px solid', borderColor: 'success.main' }}>
                  <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
                    "The future belongs to those who believe in the beauty of their dreams."
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'success.dark', fontWeight: 'bold' }}>
                    - Eleanor Roosevelt
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, backgroundColor: 'warning.light', borderLeft: '4px solid', borderColor: 'warning.main' }}>
                  <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
                    "Be yourself; everyone else is already taken."
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'warning.dark', fontWeight: 'bold' }}>
                    - Oscar Wilde
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, backgroundColor: 'error.light', borderLeft: '4px solid', borderColor: 'error.main' }}>
                  <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
                    "In the middle of difficulty lies opportunity."
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'error.dark', fontWeight: 'bold' }}>
                    - Albert Einstein
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 3, backgroundColor: 'info.light', borderLeft: '4px solid', borderColor: 'info.main' }}>
                  <Typography variant="h6" sx={{ fontStyle: 'italic', mb: 1 }}>
                    "Success is not final, failure is not fatal: it is the courage to continue that counts."
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: 'info.dark', fontWeight: 'bold' }}>
                    - Winston Churchill
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          {/* Recommended Books */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
              📖 Recommended Books for Stress Relief
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image="https://m.media-amazon.com/images/I/41RHKF0K1YL._SL500_.jpg"
                    alt="The Power of Now"
                    sx={{ objectFit: 'contain', bgcolor: 'grey.100' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 'bold', mb: 1 }}>
                      The Power of Now
                    </Typography>
                    <Typography variant="subtitle2" sx={{ color: 'primary.main', mb: 1 }}>
                      by Eckhart Tolle
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                      A guide to spiritual enlightenment and living in the present moment.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image="https://m.media-amazon.com/images/I/41iYeNKefoL._SL500_.jpg"
                    alt="Good Vibes Good Life"
                    sx={{ objectFit: 'contain', bgcolor: 'grey.100' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 'bold', mb: 1 }}>
                      Good Vibes, Good Life
                    </Typography>
                    <Typography variant="subtitle2" sx={{ color: 'primary.main', mb: 1 }}>
                      by Vex King
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                      How self-love is the key to unlocking your greatness.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image="https://m.media-amazon.com/images/I/51nY2HMNVHL._SL500_.jpg"
                    alt="The Alchemist"
                    sx={{ objectFit: 'contain', bgcolor: 'grey.100' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 'bold', mb: 1 }}>
                      The Alchemist
                    </Typography>
                    <Typography variant="subtitle2" sx={{ color: 'primary.main', mb: 1 }}>
                      by Paulo Coelho
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                      A magical story about following your dreams and finding your purpose.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image="https://m.media-amazon.com/images/I/41QUDbcZRcL._SL500_.jpg"
                    alt="The Four Agreements"
                    sx={{ objectFit: 'contain', bgcolor: 'grey.100' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 'bold', mb: 1 }}>
                      The Four Agreements
                    </Typography>
                    <Typography variant="subtitle2" sx={{ color: 'primary.main', mb: 1 }}>
                      by Don Miguel Ruiz
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                      Ancient Toltec wisdom for personal freedom and happiness.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Benefits of Reading Therapy */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
              Benefits of Reading Therapy
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                    🧠 Mental Stimulation
                  </Typography>
                  <Typography variant="body2">
                    Reading keeps your mind active and engaged, improving cognitive function and memory.
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                    😌 Stress Reduction
                  </Typography>
                  <Typography variant="body2">
                    Immersing yourself in a good book can reduce stress levels and provide mental escape.
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                    💡 Knowledge & Wisdom
                  </Typography>
                  <Typography variant="body2">
                    Gain new perspectives, insights, and practical wisdom for dealing with life's challenges.
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                    🎯 Improved Focus
                  </Typography>
                  <Typography variant="body2">
                    Regular reading enhances concentration and attention span in our digital age.
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                    😴 Better Sleep
                  </Typography>
                  <Typography variant="body2">
                    Reading before bed can improve sleep quality and help you wind down.
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                    💪 Emotional Resilience
                  </Typography>
                  <Typography variant="body2">
                    Stories and wisdom literature can help build emotional strength and coping skills.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default ReadingTherapy;