import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailIcon from '@mui/icons-material/Email';

function Footer() {
  return (
    <Box component="footer" sx={{ py: 8, backgroundColor: 'primary.main', color: '#fff' }}>
      <Container>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>VetriPath Foundation</Typography>
            <Typography sx={{ mb: 2, color: 'rgba(255,255,255,0.82)' }}>Guiding rural and urban students to confident college admissions, scholarships, and meaningful social impact.</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}> 
              <IconButton size="small" sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,0.12)' }}><FacebookIcon fontSize="small" /></IconButton>
              <IconButton size="small" sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,0.12)' }}><InstagramIcon fontSize="small" /></IconButton>
              <IconButton size="small" sx={{ color: '#fff', bgcolor: 'rgba(255,255,255,0.12)' }}><LinkedInIcon fontSize="small" /></IconButton>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>Explore</Typography>
            <Box sx={{ display: 'grid', gap: 1 }}>
              {['Home', 'About', 'Admission', 'Partners', 'Success'].map((label) => (
                <Link key={label} href={`/${label.toLowerCase()}`} underline="hover" sx={{ color: '#fff' }}>{label}</Link>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>Support</Typography>
            <Box sx={{ display: 'grid', gap: 1 }}>
              <Link href="/impact" underline="hover" sx={{ color: '#fff' }}>Social Impact</Link>
              <Link href="/reviews" underline="hover" sx={{ color: '#fff' }}>Reviews</Link>
              <Link href="/events" underline="hover" sx={{ color: '#fff' }}>Events</Link>
              <Link href="/contact" underline="hover" sx={{ color: '#fff' }}>Contact</Link>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>Contact</Typography>
            <Box sx={{ display: 'grid', gap: 1.5, color: 'rgba(255,255,255,0.92)' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><LocalPhoneIcon sx={{ fontSize: 18 }} /> <Typography>+91 98765 43210</Typography></Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><EmailIcon sx={{ fontSize: 18 }} /> <Typography>hello@vetripath.org</Typography></Box>
              <Typography>35 School Road, Tirunelveli, Tamil Nadu</Typography>
            </Box>
          </Grid>
        </Grid>
        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.14)' }} />
        <Typography variant="body2" align="center" sx={{ color: 'rgba(255,255,255,0.7)' }}>© 2026 VetriPath Foundation. Trusted college guidance for every student’s next step.</Typography>
      </Container>
    </Box>
  );
}

export default Footer;
