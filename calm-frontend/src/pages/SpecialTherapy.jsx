import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { Favorite as SpecialIcon } from '@mui/icons-material';

const SpecialTherapy = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Paper sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', p: 6, borderRadius: 4, mb: 6, textAlign: 'center' }}>
          <SpecialIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>Special Therapy</Typography>
        </Paper>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main' }}>
            Personalized Support
          </Typography>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 3 }}>
              We offer specialized assistance for:
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              💪 Overcoming specific phobias and anxieties
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              🎯 Goal-setting and motivation support
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              🧠 Customized mindfulness and meditation practices
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, textAlign: 'left', maxWidth: 600, mx: 'auto' }}>
              💬 One-on-one guidance and support
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, textAlign: 'center', maxWidth: 600, mx: 'auto', fontWeight: 'bold' }}>
              Contact us at: sukoon665@gmail.com
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Advanced personalized therapy features and professional consultation booking system coming soon.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default SpecialTherapy;