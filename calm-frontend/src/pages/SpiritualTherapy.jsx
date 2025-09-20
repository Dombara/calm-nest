import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { Psychology as SpiritualIcon } from '@mui/icons-material';

const SpiritualTherapy = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Paper sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', p: 6, borderRadius: 4, mb: 6, textAlign: 'center' }}>
          <SpiritualIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>Spiritual Therapy</Typography>
        </Paper>
        <Paper sx={{ p: 4, textAlign: 'center' }}><Typography variant="h4" sx={{ mb: 2, color: 'primary.main' }}>Coming Soon</Typography></Paper>
      </Container>
    </Box>
  );
};

export default SpiritualTherapy;