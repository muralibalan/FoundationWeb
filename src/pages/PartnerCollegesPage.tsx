import { useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import SectionHeading from '../components/SectionHeading';
import CollegeCard from '../components/CollegeCard';
import { partnerColleges, partnerCollegeTags } from '../data/siteData';

function PartnerCollegesPage() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('Engineering');
  const [filters, setFilters] = useState({ city: '', type: '' });

  const filtered = useMemo(() => {
    return partnerColleges.filter((college) => {
      const matchesSearch = [college.name, college.city, college.district, college.affiliation].some((field) => field.toLowerCase().includes(search.toLowerCase()));
      const matchesTag = selectedTag ? college.courses.includes(selectedTag) : true;
      const matchesCity = filters.city ? college.city === filters.city : true;
      const matchesType = filters.type ? college.type === filters.type : true;
      return matchesSearch && matchesTag && matchesCity && matchesType;
    });
  }, [search, selectedTag, filters]);

  const cities = Array.from(new Set(partnerColleges.map((item) => item.city)));
  const types = Array.from(new Set(partnerColleges.map((item) => item.type)));

  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="Partner colleges" description="Search campuses with strong affiliations, fee transparency, hostel support and student-friendly counselling." />
        <Box sx={{ display: 'grid', gap: 3, mb: 4 }}>
          <TextField label="Search by college, city or affiliation" fullWidth value={search} onChange={(event) => setSearch(event.target.value)} />
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {partnerCollegeTags.map((tag) => (
              <Chip key={tag} label={tag} variant={selectedTag === tag ? 'filled' : 'outlined'} color="secondary" clickable onClick={() => setSelectedTag(tag)} />
            ))}
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <TextField select label="City" value={filters.city} onChange={(event) => setFilters((prev) => ({ ...prev, city: event.target.value }))} SelectProps={{ native: true }} sx={{ minWidth: 180 }}>
              <option value="">All cities</option>
              {cities.map((city) => <option key={city} value={city}>{city}</option>)}
            </TextField>
            <TextField select label="Type" value={filters.type} onChange={(event) => setFilters((prev) => ({ ...prev, type: event.target.value }))} SelectProps={{ native: true }} sx={{ minWidth: 180 }}>
              <option value="">All types</option>
              {types.map((type) => <option key={type} value={type}>{type}</option>)}
            </TextField>
            <Button variant="outlined" onClick={() => { setSearch(''); setSelectedTag('Engineering'); setFilters({ city: '', type: '' }); }}>Reset filters</Button>
          </Box>
        </Box>
        <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>{filtered.length} colleges available based on current filters.</Typography>
        <Grid container spacing={3}>
          {filtered.map((college) => (
            <Grid item xs={12} md={6} key={college.id}>
              <CollegeCard {...college} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default PartnerCollegesPage;
