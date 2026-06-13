import { useEffect, useMemo, useState } from 'react';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

function AnimatedCounter({ value, suffix = '+', label }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const steps = useMemo(() => Math.max(1, Math.floor(value / 30)), [value]);

  useEffect(() => {
    let current = 0;
    const interval = window.setInterval(() => {
      current += steps;
      if (current >= value) {
        setCount(value);
        window.clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 25);

    return () => window.clearInterval(interval);
  }, [value, steps]);

  return (
    <motion.div whileHover={{ y: -4 }}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>{count}{suffix}</Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>{label}</Typography>
    </motion.div>
  );
}

export default AnimatedCounter;
