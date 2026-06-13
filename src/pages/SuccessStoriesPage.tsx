import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import SectionHeading from '../components/SectionHeading';
import { testimonials } from '../data/siteData';

const categories = ['All', 'Engineering', 'Nursing', 'Commerce', 'Diploma', 'PG'];

function SuccessStoriesPage() {
  const [selected, setSelected] = useState('All');
  const filtered = selected === 'All' ? testimonials : testimonials.filter((item) => item.highlight.includes(selected));

  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="Success stories" description="See how students transformed their college journey with practical guidance, scholarships and supportive counselling." />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
          {categories.map((category) => (
            <Button key={category} variant={selected === category ? 'contained' : 'outlined'} color="secondary" size="small" onClick={() => setSelected(category)}>{category}</Button>
          ))}
        </Box>
        <Grid container spacing={3}>
          {filtered.map((item) => (
            <Grid item xs={12} md={6} key={item.id}>
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h5" sx={{ mb: 1, fontWeight: 700 }}>{item.name}</Typography>
                <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>{item.role}</Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>&quot;{item.quote}&quot;</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.highlight}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default SuccessStoriesPage;
