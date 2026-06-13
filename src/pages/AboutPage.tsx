import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import SectionHeading from '../components/SectionHeading';
import Timeline from '../components/Timeline';
import { growthTimeline, teamMembers } from '../data/siteData';

function AboutPage() {
  return (
    <Box component="main" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <SectionHeading title="About VetriPath Foundation" description="A trusted education support foundation helping students from tenth grade to postgraduate admissions, with a strong commitment to rural outreach and social impact." />
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Our story is built on trust, proven college connections, and student-first support.</Typography>
            <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>Since 2018, VetriPath has guided students and parents through college admissions, scholarship planning and community programs. We bridge the gap between ambitions and admissions by offering clear processes, verified partners, and compassionate counselling.</Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary' }}>Our team combines education experience, local understanding, and active outreach so every family can choose a confident path forward.</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, borderRadius: 4, boxShadow: '0 24px 60px rgba(16,42,58,0.08)' }}>
              <Typography variant="subtitle1" sx={{ mb: 2, color: 'secondary.main', fontWeight: 700 }}>Founder message</Typography>
              <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>&quot;We believe every student deserves clear guidance and access to reliable college opportunities, especially families in rural regions. Our work combines trusted college ties with real social outreach.&quot;</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
                <Avatar sx={{ width: 64, height: 64, bgcolor: 'primary.main' }}>S</Avatar>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Sathish Kumar</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>Founder & Lead Counsellor</Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Mission, vision, values" description="A guiding framework that keeps student success and community trust at the center of every decision." />
        <Grid container spacing={3}>
          {[
            { title: 'Mission', text: 'Offer transparent counselling, verified partner colleges and scholarship guidance for students from every background.' },
            { title: 'Vision', text: 'Build a future where rural and first-generation students access quality college admissions and career opportunities.' },
            { title: 'Values', text: 'Trust, empathy, evidence-based planning, and long-term community impact.' }
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h6" sx={{ mb: 2, color: 'primary.main', fontWeight: 700 }}>{item.title}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Timeline of growth" description="Key milestones that show how our foundation expanded trusted guidance, partner colleges and social outreach." />
        <Timeline items={growthTimeline} />
      </Container>

      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <SectionHeading title="Meet the counsellors" description="Experienced professionals who know college admission rules, scholarship options and student support needs." />
        <Grid container spacing={3}>
          {teamMembers.map((member) => (
            <Grid item xs={12} sm={6} md={3} key={member.name}>
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider', height: '100%' }}>
                <Avatar sx={{ width: 72, height: 72, mb: 3, bgcolor: 'secondary.main' }}>{member.name.charAt(0)}</Avatar>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{member.name}</Typography>
                <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>{member.role}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>{member.summary}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default AboutPage;
