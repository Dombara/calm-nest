import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { ChildCare as ChildIcon } from '@mui/icons-material';

const ChildTherapy = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Paper sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', p: 6, borderRadius: 4, mb: 6, textAlign: 'center' }}>
          <ChildIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>Child Therapy</Typography>
        </Paper>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
            Child-Friendly Stress Relief
          </Typography>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Simple Activities for Children:
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              🎨 Drawing and coloring to express emotions
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              🧘‍♀️ Simple breathing exercises (like blowing bubbles)
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              🎵 Listening to calming music or nature sounds
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              📚 Reading uplifting children's stories
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              🤗 Talking about feelings with trusted adults
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Interactive games and guided activities for children are being developed.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default ChildTherapy;