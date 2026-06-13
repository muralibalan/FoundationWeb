import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import { motion } from 'framer-motion';
import EnquiryDialog from '../components/EnquiryDialog';
import SectionHeading from '../components/SectionHeading';
import AnimatedCounter from '../components/AnimatedCounter';
import TestimonialCarousel from '../components/TestimonialCarousel';
import CollegeCard from '../components/CollegeCard';
import FAQAccordion from '../components/FAQAccordion';
import { trustStats, processSteps, socialEvents, faqItems, featuredColleges } from '../data/siteData';

const heroMotion = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };

function HomePage() {
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTag, setSelectedTag] = useState('Engineering');

  return (
    <Box component="main" sx={{ pb: 12 }}>
      <Container sx={{ pt: { xs: 6, md: 10 }, pb: { xs: 4, md: 8 } }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <motion.div initial="hidden" animate="visible" variants={heroMotion}>
              <Typography variant="h1" sx={{ mb: 3, maxWidth: 560 }}>Trusted college guidance that creates confident futures.</Typography>
              <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary', maxWidth: 540 }}>VetriPath Foundation connects students and families with verified partner colleges, scholarship support, and community-led admission counselling.</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Button variant="contained" color="secondary" size="large" onClick={() => setOpenDialog(true)}>Book Free Counselling</Button>
                <Button variant="outlined" color="primary" size="large" component={RouterLink} to="/partners">View Partner Colleges</Button>
              </Box>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={6}>
            <motion.div initial="hidden" animate="visible" variants={heroMotion}>
              <Paper sx={{ p: 4, bgcolor: 'rgba(15,42,60,0.96)', color: '#fff', borderRadius: 4, minHeight: 360, position: 'relative', overflow: 'hidden' }}>
                <Box sx={{ position: 'absolute', right: -40, top: -40, width: 180, height: 180, bgcolor: 'secondary.main', opacity: 0.2, borderRadius: '50%' }} />
                <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>Your admission journey starts with clarity.</Typography>
                <Typography variant="body2" sx={{ mb: 4 }}>We blend expert counselling, college partnerships, and scholarship-ready planning so families can choose with confidence.</Typography>
                <Box sx={{ display: 'grid', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><Typography sx={{ fontWeight: 700 }}>01</Typography><Typography>Personalised college matching for every student.</Typography></Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><Typography sx={{ fontWeight: 700 }}>02</Typography><Typography>Verified partner colleges with transparent fees and facilities.</Typography></Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><Typography sx={{ fontWeight: 700 }}>03</Typography><Typography>Scholarship and finance support to reduce family stress.</Typography></Box>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 6 } }}>
        <Paper sx={{ p: 3, borderRadius: 4, backdropFilter: 'blur(14px)' }}>
          <Grid container spacing={2} justifyContent="space-between">
            {trustStats.map((stat) => (
              <Grid item xs={6} sm={3} key={stat.label}>
                <AnimatedCounter value={stat.value} label={stat.label} />
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="How VetriPath guides every admission step" description="A simple, evidence-driven process built for students, parents and first-generation college families." />
        <Grid container spacing={3}>
          {processSteps.map((step, index) => (
            <Grid item xs={12} sm={6} md={3} key={step.title}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <Paper sx={{ p: 4, minHeight: 230, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', fontWeight: 700 }}>{`Step ${index + 1}`}</Typography>
                  <Typography variant="h5" sx={{ mb: 1 }}>{step.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{step.description}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Featured partner colleges" description="Browse trusted institutions with strong affiliations, affordable programs and student support." />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
          {['Engineering', 'Science', 'Nursing', 'Diploma'].map((tag) => (
            <Chip key={tag} label={tag} clickable color={selectedTag === tag ? 'secondary' : 'default'} onClick={() => setSelectedTag(tag)} />
          ))}
        </Box>
        <Grid container spacing={3}>
          {featuredColleges.filter((college) => college.courses.includes(selectedTag)).map((college) => (
            <Grid item xs={12} md={6} key={college.id}>
              <CollegeCard {...college} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Student story highlight" description="A real story from a family who gained clarity and a secure admission through guidance." />
        <Paper sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 4, boxShadow: '0 24px 54px rgba(16,42,58,0.1)' }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>From confusion to a confirmed nursing seat.</Typography>
              <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>When Meena reached out, her family needed honest advice, fee options, and a dependable college. We guided her through entrance steps, hostel choices and scholarship applications.</Typography>
              <Button variant="contained" color="secondary" size="large" onClick={() => setOpenDialog(true)}>Start your story</Button>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ p: 3, bgcolor: '#f7f6f1', borderRadius: 4, minHeight: 260 }}>
                <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 700 }}>Outcome</Typography>
                <Typography variant="body2" sx={{ mb: 1.5 }}>Confirmed seat at Shakti Nursing Academy</Typography>
                <Typography variant="body2" sx={{ mb: 1.5 }}>Hostel support arranged</Typography>
                <Typography variant="body2" sx={{ mb: 1.5 }}>Scholarship review completed</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>Trusted by families who need practical help and clear outcomes.</Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="What families say" description="Feedback from students and parents who experienced guidance, transparent support and real follow-up." />
        <TestimonialCarousel />
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Our social work focus" description="Practical outreach to help students in rural communities stay connected to education opportunities." />
        <Grid container spacing={3}>
          {socialEvents.slice(0, 3).map((event) => (
            <Grid item xs={12} md={4} key={event.id}>
              <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
                <Paper sx={{ p: 4, borderRadius: 4, minHeight: 220, border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', fontWeight: 700 }}>{event.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>{event.description}</Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Frequently asked questions" description="Clear answers to common questions about counselling, college partnerships and scholarship help." />
        <FAQAccordion items={faqItems} />
      </Container>

      <Box sx={{ position: 'fixed', bottom: 24, right: 24, display: { xs: 'none', md: 'flex' }, flexDirection: 'column', gap: 2, zIndex: 1000 }}>
        <Button href="https://wa.me/919876543210" target="_blank" variant="contained" color="secondary">WhatsApp Us</Button>
        <Button href="tel:+919876543210" variant="outlined" color="primary">Call Now</Button>
      </Box>

      <EnquiryDialog open={openDialog} onClose={() => setOpenDialog(false)} />
    </Box>
  );
}

export default HomePage;
