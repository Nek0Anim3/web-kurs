'use client';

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
import { startTransition } from 'react';

interface AddWishDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => Promise<unknown>;
  initialValues?: { itemname: string; price: number };
}

export default function AddWishDialog({
  open,
  onClose,
  onSubmit,
  initialValues,
}: AddWishDialogProps) {
  const isEdit = !!initialValues;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onClose();
    startTransition(async () => { await onSubmit(formData) });
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{isEdit ? 'Edit Wish' : 'New Wish'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              autoFocus
              required
              name="itemname"
              label="Wish Name"
              defaultValue={initialValues?.itemname}
              fullWidth
            />
            <TextField
              required
              name="price"
              label="Price"
              type="number"
              defaultValue={initialValues?.price}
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
            {isEdit ? 'Save' : 'Submit'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}