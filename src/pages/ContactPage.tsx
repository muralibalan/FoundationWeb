import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SectionHeading from '../components/SectionHeading';
import { contactInfo, faqItems } from '../data/siteData';

function ContactPage() {
  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="Contact us" description="Reach out for free counselling, admissions support, or to learn more about our partner colleges and social programs." />
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Get in touch</Typography>
              <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>Phone: {contactInfo.phone}</Typography>
              <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>Email: {contactInfo.email}</Typography>
              <Typography variant="body2" sx={{ mb: 1, color: 'text.secondary' }}>Address: {contactInfo.address}</Typography>
              <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>Office hours: {contactInfo.timing}</Typography>
              <Button href="https://wa.me/919876543210" target="_blank" variant="contained" color="secondary" sx={{ mb: 2 }}>WhatsApp counsellor</Button>
              <Button href="tel:+919876543210" variant="outlined" color="primary">Call now</Button>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Quick callback request</Typography>
              <Box component="form" sx={{ display: 'grid', gap: 2 }}>
                <TextField label="Name" fullWidth />
                <TextField label="Phone" fullWidth />
                <TextField label="Email" fullWidth />
                <TextField label="Message" multiline minRows={4} fullWidth />
                <Button variant="contained" color="secondary" size="large">Send request</Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ py: { xs: 4, md: 8 } }}>
          <SectionHeading title="Map placeholder" description="Our office is centrally located to support students and parents in the region." />
          <Paper sx={{ minHeight: 320, borderRadius: 4, bgcolor: '#dbe9f0', display: 'grid', placeItems: 'center' }}>
            <Typography variant="h6" sx={{ color: 'text.secondary' }}>Map placeholder</Typography>
          </Paper>
        </Box>

        <Box sx={{ py: { xs: 4, md: 8 } }}>
          <SectionHeading title="FAQ" description="Find answers to common questions about our admissions guidance and support services." />
          <Box sx={{ display: 'grid', gap: 2 }}>
            {faqItems.slice(0, 4).map((item) => (
              <Paper key={item.question} sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>{item.question}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.answer}</Typography>
              </Paper>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default ContactPage;
