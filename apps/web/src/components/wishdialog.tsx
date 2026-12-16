'use client';

import * as React from 'react';
import {
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  InputAdornment,
} from '@mui/material';

interface AddWishDialogProps {
  open: boolean;
  onClose: () => void;
  onAddWish?: (wish: { itemname: string; price: string }) => void;
}

export default function AddWishDialog({
  open,
  onClose,
  onAddWish,
}: AddWishDialogProps) {
    
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const itemname = String(formData.get('itemname') || '');
    const price = String(formData.get('price') || '');

    onAddWish?.({ itemname, price });
    onClose();
  };

  return (
   <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
        <form onSubmit={handleSubmit}>
            <DialogTitle>New Wish</DialogTitle>
            <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
                <TextField
                autoFocus
                required
                name="itemname"
                label="Wish Name"
                fullWidth
                />

                <TextField
                required
                name="price"
                label="Price"
                type="number"
                fullWidth
                slotProps={{
                    htmlInput: { min: 0, step: '0.01' },
                    input: {
                    startAdornment: (
                        <InputAdornment position="start">₴</InputAdornment>
                    ),
                    },
                }}
                />
            </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={onClose} color="inherit">
                Cancel
            </Button>
            <Button type="submit" variant="contained">
                Submit
            </Button>
            </DialogActions>
        </form>
    </Dialog>
  );
}
