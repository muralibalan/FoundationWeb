import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import SectionHeading from '../components/SectionHeading';
import { testimonials } from '../data/siteData';

function ReviewsPage() {
  const averageRating = 4.8;
  const totalReviews = testimonials.length;

  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="Reviews & feedback" description="Hear from students and parents about our transparent guidance, college connections and follow-through." />
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 4, bgcolor: 'primary.main', color: '#fff' }}>
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>{averageRating.toFixed(1)}</Typography>
              <Rating value={averageRating} precision={0.1} readOnly sx={{ mb: 2 }} />
              <Typography variant="body2" sx={{ mb: 2 }}>Based on {totalReviews} student and parent reviews.</Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)' }}>We maintain honest feedback and use every review to improve student support.</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={8}>
            <Grid container spacing={3}>
              {testimonials.slice(0, 4).map((item) => (
                <Grid item xs={12} sm={6} key={item.id}>
                  <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{item.name}</Typography>
                    <Rating value={item.rating} precision={0.5} readOnly size="small" sx={{ mb: 1 }} />
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.quote}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        <Box sx={{ py: { xs: 4, md: 8 } }}>
          <SectionHeading title="Parent feedback" description="Parents appreciate the honest communication, college transparency and respectful process." />
          <Grid container spacing={3}>
            {testimonials.slice(2, 6).map((item) => (
              <Grid item xs={12} md={6} key={item.id}>
                <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{item.name}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.role}</Typography>
                  <Typography variant="body2" sx={{ mt: 2 }}>{item.quote}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>Submit your experience</Typography>
          <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>If we have guided your student or family, please share your feedback to help others trust true support.</Typography>
          <Button variant="contained" color="secondary" href="/contact">Share review</Button>
        </Paper>
      </Container>
    </Box>
  );
}

export default ReviewsPage;
