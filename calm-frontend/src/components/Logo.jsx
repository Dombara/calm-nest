import React from 'react';
import { Box, Typography } from '@mui/material';

const Logo = ({ size = 'medium', variant = 'full', color = 'primary.main' }) => {
  const sizes = {
    small: { fontSize: '1.2rem', iconSize: 20 },
    medium: { fontSize: '1.8rem', iconSize: 30 },
    large: { fontSize: '2.5rem', iconSize: 40 },
    xlarge: { fontSize: '3.5rem', iconSize: 50 }
  };

  const currentSize = sizes[size];

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      {/* Custom Icon/Symbol */}
      <Box
        sx={{
          width: currentSize.iconSize,
          height: currentSize.iconSize,
          borderRadius: '50%',
          background: `linear-gradient(135deg, #4CAF50 0%, #2196F3 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        }}
      >
        <Typography
          sx={{
            color: 'white',
            fontSize: currentSize.iconSize * 0.6,
            fontWeight: 'bold',
            textShadow: '0 1px 2px rgba(0,0,0,0.3)'
          }}
        >
          ♡
        </Typography>
      </Box>
      
      {/* Text */}
      {variant === 'full' && (
        <Typography
          variant="h4"
          component="div"
          sx={{
            fontSize: currentSize.fontSize,
            fontWeight: 'bold',
            color: color,
            letterSpacing: '0.1em',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)',
            background: `linear-gradient(135deg, #4CAF50 0%, #2196F3 100%)`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'inline-block'
          }}
        >
          CalmNest
        </Typography>
      )}
    </Box>
  );
};

export default Logo;