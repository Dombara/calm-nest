import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { SelfImprovement as YogaIcon } from '@mui/icons-material';

const YogaTherapy = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Paper
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white', p: 6, borderRadius: 4, mb: 6, textAlign: 'center',
          }}
        >
          <YogaIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Yoga Therapy
          </Typography>
        </Paper>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
            🧘‍♀️ Yoga Enhances Your Life
          </Typography>
          
          {/* About Yoga */}
          <Box sx={{ mb: 4, textAlign: 'center' }}>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.7, maxWidth: 800, mx: 'auto' }}>
              Yoga is a mind and body practice. Various styles of yoga combine physical postures, breathing techniques, 
              and meditation or relaxation. Yoga is an ancient practice that may have originated in India. It involves 
              movement, meditation, and breathing techniques to promote mental and physical well-being.
            </Typography>
          </Box>

          {/* Benefits of Yoga */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
              ✨ Benefits of Yoga
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%', p: 2 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'primary.main' }}>
                    🧠 Mental Health Benefits
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2">• Reduces stress and anxiety</Typography>
                    <Typography variant="body2">• Improves mood and emotional well-being</Typography>
                    <Typography variant="body2">• Enhances focus and concentration</Typography>
                    <Typography variant="body2">• Promotes better sleep quality</Typography>
                    <Typography variant="body2">• Increases self-awareness and mindfulness</Typography>
                  </Box>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%', p: 2 }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'secondary.main' }}>
                    💪 Physical Health Benefits
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="body2">• Improves flexibility and balance</Typography>
                    <Typography variant="body2">• Strengthens muscles and bones</Typography>
                    <Typography variant="body2">• Enhances cardiovascular health</Typography>
                    <Typography variant="body2">• Boosts immune system function</Typography>
                    <Typography variant="body2">• Reduces chronic pain and inflammation</Typography>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Popular Yoga Poses */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
              🤸‍♀️ Popular Yoga Poses for Beginners
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                      Mountain Pose (Tadasana)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      A foundational standing pose that improves posture and builds strength.
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      <strong>Benefits:</strong> Improves posture, strengthens thighs, ankles, and abdomen
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                      Child's Pose (Balasana)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      A resting pose that helps calm the mind and relieve stress.
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      <strong>Benefits:</strong> Relieves back pain, calms the nervous system
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                      Warrior I (Virabhadrasana I)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      A powerful standing pose that builds strength and confidence.
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      <strong>Benefits:</strong> Strengthens legs, opens hips and chest
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                      Cat-Cow Pose
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      A gentle flowing movement that warms up the spine.
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      <strong>Benefits:</strong> Improves spine flexibility, relieves back tension
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                      Corpse Pose (Savasana)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      A relaxation pose typically done at the end of practice.
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      <strong>Benefits:</strong> Deep relaxation, stress relief, mental clarity
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                      Downward Dog
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      An energizing pose that stretches and strengthens the whole body.
                    </Typography>
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      <strong>Benefits:</strong> Strengthens arms and legs, improves circulation
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* YouTube Video Tutorials */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
              📹 Video Tutorials
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                      Yoga for Beginners - 20 minute Home Workout
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/v7AYKMP6rOE"
                        title="Yoga for Beginners"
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
                      Morning Yoga - Gentle Awakening Practice
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/VaoV1PrYft4"
                        title="Morning Yoga"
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
                      Yoga for Stress Relief and Anxiety
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/hJbRpHZr_d0"
                        title="Yoga for Stress Relief"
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
                      Bedtime Yoga - Deep Sleep Practice
                    </Typography>
                    <Box sx={{ position: 'relative', height: 250, borderRadius: 2, overflow: 'hidden' }}>
                      <iframe
                        width="100%"
                        height="250"
                        src="https://www.youtube.com/embed/BiWnaZ2ZwgY"
                        title="Bedtime Yoga"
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

          {/* Tips for Beginners */}
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h5" sx={{ mb: 3, color: 'primary.main' }}>
              💡 Tips for Yoga Beginners
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'primary.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'primary.dark' }}>
                    🕰️ Start Slow
                  </Typography>
                  <Typography variant="body2">
                    Begin with 10-15 minute sessions and gradually increase duration as you build strength and flexibility.
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'secondary.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'secondary.dark' }}>
                    👂 Listen to Your Body
                  </Typography>
                  <Typography variant="body2">
                    Never force poses. If something hurts, back off. Yoga should feel challenging but never painful.
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'success.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'success.dark' }}>
                    🧘‍♂️ Focus on Breathing
                  </Typography>
                  <Typography variant="body2">
                    Coordinate movement with breath. This helps you stay present and maximizes the benefits.
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'warning.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'warning.dark' }}>
                    🔄 Be Consistent
                  </Typography>
                  <Typography variant="body2">
                    Regular practice is more beneficial than occasional long sessions. Aim for consistency over intensity.
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'error.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'error.dark' }}>
                    🎯 Set Realistic Goals
                  </Typography>
                  <Typography variant="body2">
                    Focus on how yoga makes you feel rather than how poses look. Progress comes with time and patience.
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 3, height: '100%', backgroundColor: 'info.light' }}>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'info.dark' }}>
                    🧘‍♀️ Create Sacred Space
                  </Typography>
                  <Typography variant="body2">
                    Find a quiet, comfortable space for practice. This helps create a routine and peaceful mindset.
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

export default YogaTherapy;