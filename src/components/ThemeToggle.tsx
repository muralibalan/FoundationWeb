import { useContext } from 'react';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { ColorModeContext } from '../theme/ColorModeContext';

function ThemeToggle() {
  const { toggleColorMode, mode } = useContext(ColorModeContext);

  return (
    <IconButton onClick={toggleColorMode} size="large" sx={{ color: 'text.secondary' }}>
      {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  );
}

export default ThemeToggle;
