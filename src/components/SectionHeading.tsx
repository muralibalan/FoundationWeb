import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

interface SectionHeadingProps {
  title: string;
  description: string;
}

function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <Box sx={{ mb: 4, maxWidth: 720 }}>
      <Typography variant="h3" sx={{ mb: 1 }}>{title}</Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary' }}>{description}</Typography>
    </Box>
  );
}

export default SectionHeading;
