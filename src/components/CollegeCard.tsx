import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Rating from '@mui/material/Rating';
import { motion } from 'framer-motion';

interface CollegeCardProps {
  name: string;
  city: string;
  district: string;
  courses: string[];
  affiliation: string;
  rating: number;
  fees: string;
  hostel: boolean;
  transport: boolean;
  type: string;
}

function CollegeCard({ name, city, district, courses, affiliation, rating, fees, hostel, transport, type }: CollegeCardProps) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      <Box sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 4, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 18px 38px rgba(16,42,58,0.08)' }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 1, fontWeight: 700 }}>{name}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>{city}, {district}</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {courses.slice(0, 3).map((course) => <Chip key={course} label={course} size="small" />)}
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}><strong>Affiliation:</strong> {affiliation}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}><strong>Fees:</strong> {fees}</Typography>
        </Box>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Rating value={rating} precision={0.1} readOnly size="small" />
            <Typography variant="body2">{rating.toFixed(1)}</Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>{type} • {hostel ? 'Hostel' : 'No hostel'} • {transport ? 'Transport' : 'No transport'}</Typography>
          <Button variant="contained" size="medium" color="secondary">View details</Button>
        </Box>
      </Box>
    </motion.div>
  );
}

export default CollegeCard;
