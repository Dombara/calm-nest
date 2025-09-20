import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { Chat as ChatIcon } from '@mui/icons-material';

const TalkingTherapy = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Paper sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', p: 6, borderRadius: 4, mb: 6, textAlign: 'center' }}>
          <ChatIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>Talking Therapy</Typography>
        </Paper>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
            Talking Helps
          </Typography>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>
              Benefits of Talking Therapy:
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              • Helps you express your feelings and thoughts in a safe environment
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              • Provides emotional relief through sharing your experiences
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              • Offers new perspectives on your challenges
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              • Builds stronger connections with others
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Interactive talking therapy features and professional consultation options coming soon.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default TalkingTherapy;