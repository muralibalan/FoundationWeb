import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import SectionHeading from '../components/SectionHeading';
import { eventsUpdates, socialGallery } from '../data/siteData';

function EventsPage() {
  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="Events & updates" description="Stay informed about admission camps, career workshops and social outreach events near you." />
        <Grid container spacing={3}>
          {eventsUpdates.map((event) => (
            <Grid item xs={12} md={4} key={event.id}>
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700, color: 'primary.main' }}>{event.title}</Typography>
                <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>{event.date}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{event.note}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ py: { xs: 4, md: 8 } }}>
          <SectionHeading title="Photo gallery" description="Visual stories from our admission camps, community drives and education support activities." />
          <Grid container spacing={3}>
            {socialGallery.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Paper sx={{ position: 'relative', height: 220, borderRadius: 4, overflow: 'hidden', bgcolor: 'primary.main' }}>
                  <Box sx={{ position: 'absolute', inset: 0, opacity: 0.15, background: 'linear-gradient(135deg, rgba(255,255,255,0.3), transparent)' }} />
                  <Box sx={{ position: 'absolute', inset: 0, p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700 }}>{item.title}</Typography>
                    <Typography variant="body2" sx={{ color: '#fff' }}>{item.label}</Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>Register now for upcoming admissions camps and career guidance seminars.</Typography>
          <Button variant="contained" color="secondary" size="large" href="/contact">Register for updates</Button>
        </Box>
      </Container>
    </Box>
  );
}

export default EventsPage;
