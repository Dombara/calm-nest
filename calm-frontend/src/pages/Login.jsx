import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  Tab,
  Tabs,
  InputAdornment,
  IconButton,
  CircularProgress,
  useTheme,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person as PersonIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [tabValue, setTabValue] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useAuth();

  const from = location.state?.from?.pathname || '/';

  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  // Register form state
  const [registerData, setRegisterData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setError('');
    setSuccess('');
  };

  const handleLoginChange = (field) => (event) => {
    setLoginData({
      ...loginData,
      [field]: event.target.value,
    });
  };

  const handleRegisterChange = (field) => (event) => {
    setRegisterData({
      ...registerData,
      [field]: event.target.value,
    });
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    
    if (!loginData.email.trim() || !loginData.password.trim()) {
      setError('Please fill in all fields!');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await login(loginData.email, loginData.password);
      
      if (result.success) {
        setSuccess('Sign in successful!');
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1500);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    
    if (!registerData.username.trim() || !registerData.email.trim() || !registerData.password.trim()) {
      setError('Please fill in all fields!');
      return;
    }

    if (registerData.password.length < 4) {
      setError('Password must be at least 4 characters long');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('🚀 Attempting registration with:', {
        username: registerData.username,
        email: registerData.email,
        passwordLength: registerData.password.length
      });
      
      const result = await register(registerData.username, registerData.email, registerData.password);
      
      console.log('📥 Registration result:', result);
      
      if (result.success) {
        setSuccess('Sign up successful!');
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1500);
      } else {
        setError(result.error);
      }
    } catch (err) {
      console.error('💥 Registration error:', err);
      setError(err.response?.data?.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const LoginForm = () => (
    <Box component="form" onSubmit={handleLoginSubmit} sx={{ mt: 2 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 1, fontWeight: 'bold' }}>
        Welcome Back 🤗
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Please enter your details.
      </Typography>

      <TextField
        fullWidth
        label="Email"
        type="email"
        value={loginData.email}
        onChange={handleLoginChange('email')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <EmailIcon color="primary" />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
        required
      />

      <TextField
        fullWidth
        label="Password"
        type={showPassword ? 'text' : 'password'}
        value={loginData.password}
        onChange={handleLoginChange('password')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LockIcon color="primary" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
        required
      />

      <Typography
        variant="body2"
        color="primary"
        sx={{ mb: 3, cursor: 'pointer', textAlign: 'right' }}
      >
        Forgot Password?
      </Typography>

      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        disabled={loading}
        sx={{
          mb: 3,
          py: 1.5,
          fontSize: '1.1rem',
          fontWeight: 'bold',
        }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
      </Button>

      <Typography variant="body2" align="center">
        Don't have an account?{' '}
        <Button
          variant="text"
          onClick={() => setTabValue(1)}
          sx={{ p: 0, minWidth: 'auto', textTransform: 'none', fontWeight: 'bold' }}
        >
          Sign up
        </Button>
      </Typography>
    </Box>
  );

  const RegisterForm = () => (
    <Box component="form" onSubmit={handleRegisterSubmit} sx={{ mt: 2 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 1, fontWeight: 'bold' }}>
        Create an account
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Let's get started.
      </Typography>

      <TextField
        fullWidth
        label="Username"
        value={registerData.username}
        onChange={handleRegisterChange('username')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <PersonIcon color="primary" />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
        required
      />

      <TextField
        fullWidth
        label="Email"
        type="email"
        value={registerData.email}
        onChange={handleRegisterChange('email')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <EmailIcon color="primary" />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
        required
      />

      <TextField
        fullWidth
        label="Password"
        type={showPassword ? 'text' : 'password'}
        value={registerData.password}
        onChange={handleRegisterChange('password')}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LockIcon color="primary" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
        required
        helperText="Password must be at least 6 characters long"
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        size="large"
        disabled={loading}
        sx={{
          mb: 3,
          py: 1.5,
          fontSize: '1.1rem',
          fontWeight: 'bold',
        }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign Up'}
      </Button>

      <Typography variant="body2" align="center">
        Already have an account?{' '}
        <Button
          variant="text"
          onClick={() => setTabValue(0)}
          sx={{ p: 0, minWidth: 'auto', textTransform: 'none', fontWeight: 'bold' }}
        >
          Sign in
        </Button>
      </Typography>
    </Box>
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 2, md: 4 },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            minHeight: { md: '600px' },
            borderRadius: { xs: 2, md: 4 },
            overflow: 'hidden',
            boxShadow: theme.shadows[24],
            mx: { xs: 1, sm: 0 },
          }}
        >
          {/* Image Section */}
          <Box
            sx={{
              flex: { md: 1 },
              background: `url('/images/signupill.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              minHeight: { xs: '200px', md: 'auto' },
              display: { xs: 'none', md: 'block' },
            }}
          />

          {/* Form Section */}
          <Paper
            sx={{
              flex: { md: 1 },
              p: { xs: 3, sm: 4 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              maxWidth: { xs: '100%', md: '500px' },
              borderRadius: { xs: 2, md: 0 },
              minHeight: { xs: 'auto', md: '600px' },
            }}
          >
            {/* Back Button */}
            <Button
              component={Link}
              to="/"
              startIcon={<ArrowBackIcon />}
              sx={{ alignSelf: 'flex-start', mb: 2 }}
            >
              Back
            </Button>

            {/* Tabs */}
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              sx={{ mb: 3 }}
              indicatorColor="primary"
              textColor="primary"
            >
              <Tab label="Sign In" />
              <Tab label="Sign Up" />
            </Tabs>

            {/* Alerts */}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {success}
              </Alert>
            )}

            {/* Forms */}
            {tabValue === 0 ? <LoginForm /> : <RegisterForm />}
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;