import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import { testimonials } from '../data/siteData';
import { motion, AnimatePresence } from 'framer-motion';

function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const activeReview = testimonials[active];

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        <motion.div key={activeReview.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
          <Box sx={{ p: 4, bgcolor: 'background.paper', borderRadius: 4, boxShadow: '0 22px 48px rgba(16,42,58,0.08)' }}>
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>&quot;{activeReview.quote}&quot;</Typography>
            <Rating value={activeReview.rating} precision={0.5} readOnly sx={{ mb: 2 }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{activeReview.name}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>{activeReview.role}</Typography>
          </Box>
        </motion.div>
      </AnimatePresence>
      <Box sx={{ mt: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        {testimonials.slice(0, 5).map((item, index) => (
          <Button key={item.id} size="small" variant={index === active ? 'contained' : 'outlined'} color="secondary" onClick={() => setActive(index)}>
            {item.name.split(' ')[0]}
          </Button>
        ))}
      </Box>
    </Box>
  );
}

export default TestimonialCarousel;
