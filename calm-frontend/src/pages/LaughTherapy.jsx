import React from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Box, 
  Grid, 
  Card, 
  CardContent,
  CardMedia,
  Button
} from '@mui/material';
import { EmojiEmotions as LaughIcon } from '@mui/icons-material';

const LaughTherapy = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Paper sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', p: 6, borderRadius: 4, mb: 6, textAlign: 'center' }}>
          <LaughIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>Laughing Therapy</Typography>
        </Paper>
                <Paper sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
            😂 Welcome to Laughing Therapy
          </Typography>
          
          {/* About Laughter */}
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7, maxWidth: 800, mx: 'auto' }}>
              Laughter therapy uses humor to help relieve pain and stress and improve a person's sense of well-being 
              through jokes and playful exercises that encourage hearty, continuous, and lively laughter.
            </Typography>
          </Box>

          {/* Laughter Yoga Benefits */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
              🧘‍♂️ What is Laughter Yoga?
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardMedia
                    component="img"
                    height="200"
                    image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500"
                    alt="People laughing together"
                  />
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      The Four Elements of Laughter Yoga:
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Typography variant="body2">1. Clapping in rhythm to 'ho-ho-ha-ha-ha'</Typography>
                      <Typography variant="body2">2. Breathing and stretching exercises</Typography>
                      <Typography variant="body2">3. Child-like playful activities</Typography>
                      <Typography variant="body2">4. Various laughter exercises</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%', p: 2 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'secondary.main' }}>
                    🌟 Benefits of Laughter Therapy
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2">• Reduces stress hormones like cortisol</Typography>
                    <Typography variant="body2">• Boosts immune system function</Typography>
                    <Typography variant="body2">• Releases natural feel-good chemicals</Typography>
                    <Typography variant="body2">• Improves cardiovascular health</Typography>
                    <Typography variant="body2">• Enhances social connections</Typography>
                    <Typography variant="body2">• Relieves physical tension and pain</Typography>
                    <Typography variant="body2">• Improves mood and mental well-being</Typography>
                    <Typography variant="body2">• Promotes better sleep quality</Typography>
                  </Box>
                  <Button 
                    variant="outlined" 
                    href="https://www.healthline.com/nutrition/laughing-yoga" 
                    target="_blank"
                    sx={{ mt: 2 }}
                  >
                    Learn More
                  </Button>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Funny Memes Section */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
              🎭 Therapeutic Memes
            </Typography>
            <Typography variant="body2" sx={{ textAlign: 'center', mb: 3, color: 'text.secondary' }}>
              Sometimes a good laugh is all you need! Here are some wholesome memes to brighten your day.
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      😊 Daily Motivation
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'primary.main' }}>
                      "Today's mood: Grateful for coffee and indoor plumbing. 
                      The bar is low but consistently exceeded!"
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      🧘‍♀️ Meditation Reality
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'primary.main' }}>
                      "Meditation: The practice of not checking your phone for 
                      5 minutes. Level: Expert unlocked!"
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      💪 Self-Care Mode
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'primary.main' }}>
                      "Self-care Sunday: Ordering pizza and calling it 
                      'nourishing my soul with Italian cuisine.'"
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      🌱 Growth Mindset
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'primary.main' }}>
                      "I'm not procrastinating, I'm just giving my ideas time 
                      to marinate to perfection!"
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      🎯 Life Balance
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'primary.main' }}>
                      "Work-life balance: Successfully ignoring both work 
                      and life responsibilities equally!"
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                      🎉 Positive Vibes
                    </Typography>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'primary.main' }}>
                      "My therapist: 'How do you cope with stress?' 
                      Me: 'Memes and positive self-talk... mostly memes.'"
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Comedy Stand-up Videos */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
              🎤 Comedy Stand-up Therapy
            </Typography>
            <Typography variant="body2" sx={{ textAlign: 'center', mb: 3, color: 'text.secondary' }}>
              Watch these hilarious stand-up comedy clips to boost your mood and get some good laughs!
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Russell Howard - Modern Life
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/Tqsz6fjvhZM"
                        title="Russell Howard Comedy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: '8px' }}
                      ></iframe>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Kevin Hart - Everyday Struggles
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/Y2Oj9gllHno"
                        title="Kevin Hart Comedy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: '8px' }}
                      ></iframe>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Gabriel Iglesias - Fluffy Stories
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/XDlyS4N__3o"
                        title="Gabriel Iglesias Comedy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: '8px' }}
                      ></iframe>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Jim Gaffigan - Food & Family
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/z12bz7adLKI"
                        title="Jim Gaffigan Comedy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: '8px' }}
                      ></iframe>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Ali Wong - Life & Relationships
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/pjSxOnCkHIA"
                        title="Ali Wong Comedy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: '8px' }}
                      ></iframe>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Dave Chappelle - Social Commentary
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/J38ZBIvLank"
                        title="Dave Chappelle Comedy"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: '8px' }}
                      ></iframe>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Laughter Exercises */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
              🤸‍♂️ Try These Laughter Exercises
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'primary.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'primary.dark' }}>
                    😄 Greeting Laughter
                  </Typography>
                  <Typography variant="body2">
                    Instead of saying hello, try laughing as a greeting. Start with "Ho ho ho, ha ha ha" 
                    and see how infectious it becomes!
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'secondary.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'secondary.dark' }}>
                    📞 Silent Laughter
                  </Typography>
                  <Typography variant="body2">
                    Open your mouth and laugh without making any sound. Let your body shake with 
                    silent giggles - it's surprisingly therapeutic!
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'success.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'success.dark' }}>
                    🎭 Argument Laughter
                  </Typography>
                  <Typography variant="body2">
                    Point your finger and "argue" using only laughter sounds. It transforms 
                    frustration into joy and is great for stress relief!
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'warning.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'warning.dark' }}>
                    🤗 Appreciation Laughter
                  </Typography>
                  <Typography variant="body2">
                    Look at someone (or yourself in mirror) and laugh to show appreciation. 
                    It builds connection and self-love.
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'error.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'error.dark' }}>
                    🏃‍♂️ Gradient Laughter
                  </Typography>
                  <Typography variant="body2">
                    Start with a smile, build to a chuckle, then to full belly laughter. 
                    Gradually bring it back down to a smile.
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'info.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'info.dark' }}>
                    🎪 Lion Laughter
                  </Typography>
                  <Typography variant="body2">
                    Stick out your tongue, laugh heartily while extending your hands like claws. 
                    Release inhibitions and feel free!
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default LaughTherapy;