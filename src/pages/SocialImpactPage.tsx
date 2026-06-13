import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import SectionHeading from '../components/SectionHeading';
import { socialEvents } from '../data/siteData';

function SocialImpactPage() {
  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="Social impact" description="Community-driven education work, awareness programs and rural support that build trust beyond admissions." />
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>Leading social work with measurable community benefit.</Typography>
              <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>From scholarship camps to donation drives, our foundation supports students and families facing educational and social challenges.</Typography>
              <Box sx={{ display: 'grid', gap: 2 }}>
                <Typography variant="body1"><strong>450+</strong> students supported with materials and counselling.</Typography>
                <Typography variant="body1"><strong>30+</strong> partner events in rural communities.</Typography>
                <Typography variant="body1"><strong>82</strong> verified partner colleges helping students enter supportive programs.</Typography>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={7}>
            <Grid container spacing={3}>
              {socialEvents.map((event) => (
                <Grid item xs={12} sm={6} key={event.id}>
                  <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="h6" sx={{ mb: 1, color: 'primary.main', fontWeight: 700 }}>{event.title}</Typography>
                    <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>{event.category}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{event.description}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Impact timeline" description="A year-by-year focus on education campaigns, donation drives and career support events." />
        <Box sx={{ display: 'grid', gap: 3 }}>
          {socialEvents.map((event, index) => (
            <Paper key={event.id} sx={{ p: 4, borderRadius: 4, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>{`Event ${index + 1}: ${event.title}`}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>{event.description}</Typography>
            </Paper>
          ))}
        </Box>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <Paper sx={{ p: 4, borderRadius: 4, textAlign: 'center', bgcolor: 'primary.main', color: '#fff' }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>Join our volunteer and CSR work</Typography>
          <Typography variant="body1" sx={{ mb: 3, color: 'rgba(255,255,255,0.85)' }}>Families and community partners can collaborate with VetriPath to expand access to education and local support.</Typography>
          <Button variant="contained" color="secondary" size="large" href="/contact">Get involved</Button>
        </Paper>
      </Container>
    </Box>
  );
}

export default SocialImpactPage;
