import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface TimelineItem {
  year: string;
  detail: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

function Timeline({ items }: TimelineProps) {
  return (
    <Box sx={{ display: 'grid', gap: 3, '& > div': { position: 'relative', pl: 4, borderLeft: '2px solid', borderColor: 'divider' } }}>
      {items.map((item, index) => (
        <Box key={item.year}>
          <Box sx={{ position: 'absolute', left: -20, top: 0, width: 12, height: 12, borderRadius: '50%', bgcolor: 'secondary.main' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.year}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>{item.detail}</Typography>
        </Box>
      ))}
    </Box>
  );
}

export default Timeline;
