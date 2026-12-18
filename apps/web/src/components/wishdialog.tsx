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
import { useActionState } from 'react';

interface AddWishDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function AddWishDialog({
  open,
  onClose
}: AddWishDialogProps) {
    
  const [state, formAction, isPending] = useActionState(
    async (prevState: { error?: string } | undefined, formData: FormData) => {
      const result = await addItemAction(prevState, formData);

      if (!result?.error) {
        onClose();
      }

      return result;
    },
    undefined
  );

  return (
   <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
        <form action={formAction}>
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
