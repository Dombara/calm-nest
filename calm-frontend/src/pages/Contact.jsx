import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { ContactMail as ContactIcon } from '@mui/icons-material';

const Contact = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default', py: 4 }}>
      <Container maxWidth="lg">
        <Paper sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', p: 6, borderRadius: 4, mb: 6, textAlign: 'center' }}>
          <ContactIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>Contact Us</Typography>
        </Paper>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" sx={{ mb: 3, color: 'primary.main', textAlign: 'center' }}>
            Get In Touch
          </Typography>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, textAlign: 'center' }}>
              We're here to help you on your wellness journey
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, textAlign: 'center', maxWidth: 600, mx: 'auto' }}>
              Whether you have questions about our services, need support, or want to share feedback, 
              we'd love to hear from you.
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ mb: 1, color: 'primary.main' }}>
                  📧 Email Us
                </Typography>
                <Typography variant="body1">
                  sukoon665@gmail.com
                </Typography>
              </Box>
              
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h6" sx={{ mb: 1, color: 'primary.main' }}>
                  💬 What We Can Help With
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • General questions about CalmNest services
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Technical support and feedback
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Suggestions for new features
                </Typography>
                <Typography variant="body2">
                  • Partnership and collaboration opportunities
                </Typography>
              </Box>
            </Box>
          </Box>
          
          <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
            Advanced contact forms and live chat support features coming soon.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Contact;