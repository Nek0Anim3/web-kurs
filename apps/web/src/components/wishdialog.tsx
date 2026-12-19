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
import { addItemAction } from '@/app/wishlist/actions';
import { startTransition, useActionState, useState } from 'react';

interface AddWishDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (formData: FormData) => Promise<unknown>;
}

export default function AddWishDialog({
  open,
  onClose,
  onAdd
}: AddWishDialogProps) {
    
  const [error, setError] = useState<string>();
  function closeForm() {
    setError(undefined);
    onClose();
  }

  function sendDataOptimistic(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onClose();
    startTransition(async () => {await onAdd(formData)});            
  }
  return (
   <Dialog open={open} onClose={closeForm} fullWidth maxWidth="xs">
        <form onSubmit={sendDataOptimistic}>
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
