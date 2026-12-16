import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Box,
  Typography,
  IconButton,
  Badge,
  Button,
  Paper,
  Avatar,
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1976d2' },
  },
});

function PetTimeLanding() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = now.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
  const dayStr = now.toLocaleDateString([], { weekday: 'long' });
  const dateStr = now.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  });

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#fff',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          width: '100%',
          // maxWidth: 420,
          minHeight: '100vh',
          p: 2,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Bar: Tina | PetTime | Bell */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 4,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Avatar sx={{ width: 48, height: 48, border: '1px solid #000' }}>
              <PersonOutlineIcon />
            </Avatar>
            <Typography variant="caption">Tina</Typography>
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 500 }}>
            PetTime
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <IconButton>
              <Badge badgeContent={2} color="primary">
                <NotificationsNoneIcon />
              </Badge>
            </IconButton>
          </Box>
        </Box>

        {/* Add Pet */}
        <Button
          variant="outlined"
          fullWidth
          sx={{
            py: 3,
            mb: 3,
            border: '2px solid #000',
            color: '#000',
            fontSize: '1.2rem',
            borderRadius: 2,
          }}
          onClick={() => alert('add pet clicked')}
        >
          add pet! +
        </Button>

        {/* Spacer */}
        <Box sx={{ flex: 1 }} />

        {/* Footer Time / Date */}
        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3,
            p: 2,
            border: '2px solid #000',
            borderRadius: 2,
          }}
        >
          <Typography variant="h3" sx={{ fontWeight: 600 }}>
            {timeStr}
          </Typography>
          <Box>
            <Typography variant="body1">{dayStr}</Typography>
            <Typography variant="body1">{dateStr}</Typography>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PetTimeLanding />
    </ThemeProvider>
  </React.StrictMode>
);