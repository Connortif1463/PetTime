import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Box, Typography, IconButton, Badge, Button, Paper, Avatar, Stack
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';

const API = 'http://localhost:5000/api';

const theme = createTheme({
  palette: { mode: 'light', primary: { main: '#1976d2' } },
});

function PetTimeLanding() {
  const [now, setNow] = useState(new Date());
  const [state, setState] = useState({
    caretaker: 'Tina',
    pets: [],
    notification_count: 0,
    latest_message: 'Loading...',
  });

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch Python backend state
  const loadState = async () => {
    try {
      const res = await fetch(`${API}/state`);
      const data = await res.json();
      setState(data);
    } catch (err) {
      console.error('Backend not reachable:', err);
    }
  };

  useEffect(() => {
    loadState();
  }, []);

  const handleAddPet = async () => {
    const name = prompt('Pet name?');
    if (!name) return;
    await fetch(`${API}/pets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    loadState();
  };

  const handleAddEvent = async (petName, type) => {
    await fetch(`${API}/pets/${encodeURIComponent(petName)}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, label: type }),
    });
    loadState();
  };

  const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const dayStr = now.toLocaleDateString([], { weekday: 'long' });
  const dateStr = now.toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff', display: 'flex', justifyContent: 'center' }}>
      <Box sx={{ width: '100%', maxWidth: 420, minHeight: '100vh', p: 2, display: 'flex', flexDirection: 'column' }}>

        {/* Top bar */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar sx={{ width: 48, height: 48, border: '1px solid #000' }}>
              <PersonOutlineIcon />
            </Avatar>
            <Typography variant="caption">{state.caretaker}</Typography>
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 500 }}>PetTime</Typography>

          <IconButton>
            <Badge badgeContent={state.notification_count} color="primary">
              <NotificationsNoneIcon />
            </Badge>
          </IconButton>
        </Box>

        {/* Status bubble */}
        <Paper elevation={0} sx={{ mx: 'auto', mb: 3, px: 4, py: 2, borderRadius: 999, border: '2px solid #000', textAlign: 'center' }}>
          <Typography variant="h6">{state.latest_message}</Typography>
        </Paper>

        {/* Add Pet */}
        <Button variant="outlined" fullWidth onClick={handleAddPet}
          sx={{ py: 2, mb: 2, border: '2px solid #000', color: '#000', fontSize: '1.2rem', borderRadius: 2 }}>
          add pet! +
        </Button>

        {/* Pets + Quick Events */}
        <Stack spacing={2} sx={{ mb: 2 }}>
          {state.pets.map((pet) => (
            <Paper key={pet.name} elevation={0} sx={{ p: 2, border: '2px solid #000', borderRadius: 2 }}>
              <Typography variant="h6">{pet.name}</Typography>
              <Box sx={{ mt: 1, mb: 1 }}>
                {pet.events.map((ev, i) => (
                  <Typography key={i} variant="body2">
                    {ev.name} ({ev.quantity} {ev.unit})
                  </Typography>
                ))}
              </Box>
              <Stack direction="row" spacing={1}>
                <Button size="small" variant="outlined" onClick={() => handleAddEvent(pet.name, 'Meal')}>Fed</Button>
                <Button size="small" variant="outlined" onClick={() => handleAddEvent(pet.name, 'Med')}>Meds</Button>
                <Button size="small" variant="outlined" onClick={() => handleAddEvent(pet.name, 'Activity')}>Walk</Button>
              </Stack>
            </Paper>
          ))}
        </Stack>

        <Box sx={{ flex: 1 }} />

        {/* Footer */}
        <Paper elevation={0} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, p: 2, border: '2px solid #000', borderRadius: 2 }}>
          <Typography variant="h3" sx={{ fontWeight: 600 }}>{timeStr}</Typography>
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