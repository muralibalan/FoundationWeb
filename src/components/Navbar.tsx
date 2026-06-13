import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Admission', path: '/admission' },
  { label: 'Partners', path: '/partners' },
  { label: 'Success', path: '/success' },
  { label: 'Impact', path: '/impact' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Events', path: '/events' },
  { label: 'Contact', path: '/contact' }
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const trigger = useScrollTrigger({ threshold: 40 });

  return (
    <AppBar position="sticky" elevation={trigger ? 6 : 0} sx={{ backgroundColor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 6 }, py: 1.5, minHeight: 72 }}>
        <Box component={RouterLink} to="/" sx={{ textDecoration: 'none', color: 'text.primary', display: 'flex', alignItems: 'center' }}>
          <Logo />
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
          {navItems.map((item) => (
            <Button key={item.path} component={RouterLink} to={item.path} size="large" color="inherit" sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}>
              {item.label}
            </Button>
          ))}
          <Button variant="contained" color="secondary" component={RouterLink} to="/contact">
            Enquire Now
          </Button>
          <ThemeToggle />
        </Box>

        <IconButton size="large" edge="end" color="inherit" sx={{ display: { md: 'none' } }} onClick={() => setMobileOpen(true)}>
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)} PaperProps={{ sx: { width: 280, p: 2 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h6">Menu</Typography>
          <IconButton onClick={() => setMobileOpen(false)}><CloseIcon /></IconButton>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton component={RouterLink} to={item.path} onClick={() => setMobileOpen(false)}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Button variant="contained" color="secondary" component={RouterLink} to="/contact" fullWidth sx={{ mt: 2 }} onClick={() => setMobileOpen(false)}>
          Enquire Now
        </Button>
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
          <ThemeToggle />
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
