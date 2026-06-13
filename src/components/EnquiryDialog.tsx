import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

interface EnquiryDialogProps {
  open: boolean;
  onClose: () => void;
}

function EnquiryDialog({ open, onClose }: EnquiryDialogProps) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });

  const handleChange = (field: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Book a Free Counselling Session</DialogTitle>
      <DialogContent>
        <Box component="form" sx={{ display: 'grid', gap: 2, mt: 1 }}>
          <TextField label="Name" value={form.name} onChange={handleChange('name')} fullWidth />
          <TextField label="Phone" value={form.phone} onChange={handleChange('phone')} fullWidth />
          <TextField label="Email" value={form.email} onChange={handleChange('email')} fullWidth />
          <TextField label="Your message" value={form.message} onChange={handleChange('message')} fullWidth multiline minRows={3} />
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" color="secondary" onClick={onClose}>Submit Request</Button>
      </DialogActions>
    </Dialog>
  );
}

export default EnquiryDialog;
