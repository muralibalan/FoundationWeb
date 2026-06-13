import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function Logo() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Box sx={{ width: 42, height: 42, borderRadius: 3, bgcolor: 'secondary.main', display: 'grid', placeItems: 'center' }}>
        <Typography variant="h6" sx={{ color: '#0b4d5c', fontWeight: 800 }}>V</Typography>
      </Box>
      <Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>VetriPath</Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>Foundation</Typography>
      </Box>
    </Box>
  );
}

export default Logo;
