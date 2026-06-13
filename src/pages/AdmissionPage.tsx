import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SectionHeading from '../components/SectionHeading';
import { admissionCourses, admissionChecklist, eligibilityCards } from '../data/siteData';

function AdmissionPage() {
  const [selectedCourse, setSelectedCourse] = useState('Engineering');

  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="Admission guidance for every student" description="Support for arts, science, engineering, nursing, paramedical, diploma and PG admissions with financial guidance and application support." />
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Clear admission help from first contact to college joining day.</Typography>
            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>Our team helps you understand eligibility, manage documents, prepare forms and choose campuses that match your goals and budget.</Typography>
            <Button variant="contained" color="secondary" size="large" href="/contact">Request a callback</Button>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, borderRadius: 4, boxShadow: '0 22px 44px rgba(16,42,58,0.1)' }}>
              <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', fontWeight: 700 }}>Supported courses</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {admissionCourses.map((course) => (
                  <Button key={course} size="small" variant={selectedCourse === course ? 'contained' : 'outlined'} onClick={() => setSelectedCourse(course)}>{course}</Button>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Admission workflow" description="A step-by-step plan families can follow with our support at every stage." />
        <Grid container spacing={3}>
          {[
            { title: 'Orientation', text: 'Understand course options, eligibility and scholarship potential.' },
            { title: 'College match', text: 'Select partner institutes with transparent fees, hostels, and student support.' },
            { title: 'Application support', text: 'Complete forms, collect documents, and track deadlines.' },
            { title: 'Follow-up', text: 'Receive admissions updates, counselling, and campus preparation.' }
          ].map((step) => (
            <Grid item xs={12} md={3} key={step.title}>
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700, color: 'primary.main' }}>{step.title}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{step.text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Scholarship, finance and loan support" description="Helping students and families understand the right financial route for education investment." />
        <Grid container spacing={3}>
          {[
            { title: 'Scholarship guidance', description: 'We review eligibility and help you apply for available scholarships and fee waivers.' },
            { title: 'Loan planning', description: 'Support with education loan options, documentation and repayment clarity.' },
            { title: 'Budget review', description: 'Compare college costs and select affordable programs with strong support.' }
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Paper sx={{ p: 4, borderRadius: 4, minHeight: 220, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700, color: 'primary.main' }}>{item.title}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.description}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <SectionHeading title="Required documents checklist" description="Prepare these documents early to speed up admission and scholarship applications." />
            <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
              <List>
                {admissionChecklist.map((item) => (
                  <ListItem key={item} disableGutters>
                    <ListItemIcon sx={{ color: 'secondary.main' }}><CheckCircleIcon /></ListItemIcon>
                    <ListItemText primary={item} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <SectionHeading title="Eligibility guidance" description="Find the right admission path for your current academic stage." />
            <Grid container spacing={3}>
              {eligibilityCards.map((item) => (
                <Grid item xs={12} key={item.title}>
                  <Paper sx={{ p: 3, borderRadius: 4, minHeight: 140, border: '1px solid', borderColor: 'divider' }}>
                    <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{item.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.description}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default AdmissionPage;
