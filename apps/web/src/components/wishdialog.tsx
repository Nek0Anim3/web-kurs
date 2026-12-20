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
import { startTransition, useEffect, useState } from 'react';

const ITEM_NAME_MAX_LENGTH = 50;

interface AddWishDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => Promise<unknown>;
  initialValues?: { itemname: string; price: number };
}

interface FormErrors {
  itemname?: string;
  price?: string;
}

function validate(itemname: string, price: string): FormErrors {
  const errors: FormErrors = {};

  const trimmedName = itemname.trim();
  if (!trimmedName) {
    errors.itemname = 'Enter wish name';
  } else if (trimmedName.length > ITEM_NAME_MAX_LENGTH) {
    errors.itemname = `Max ${ITEM_NAME_MAX_LENGTH} characters`;
  }

  const priceNumber = Number(price);
  if (price.trim() === '') {
    errors.price = 'Enter price';
  } else if (!Number.isFinite(priceNumber)) {
    errors.price = 'Incorrect price';
  } else if (priceNumber < 0) {
    errors.price = 'Price cannot be negative';
  } else if (priceNumber > 62000000000000) {
    errors.price = 'Even Elon Musk cant afford this!';
  }

  return errors;
}

export default function AddWishDialog({
  open,
  onClose,
  onSubmit,
  initialValues,
}: AddWishDialogProps) {
  const isEdit = !!initialValues;

  const [itemname, setItemname] = useState(initialValues?.itemname ?? '');
  const [price, setPrice] = useState(
    initialValues?.price !== undefined ? String(initialValues.price) : ''
  );
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open) {
      setItemname(initialValues?.itemname ?? '');
      setPrice(
        initialValues?.price !== undefined ? String(initialValues.price) : ''
      );
      setErrors({});
    }
  }, [open, initialValues]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const validationErrors = validate(itemname, price);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formData = new FormData(e.currentTarget);
    formData.set('itemname', itemname.trim());

    onClose();
    startTransition(async () => {
      await onSubmit(formData);
    });
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle>{isEdit ? 'Edit Wish' : 'New Wish'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              autoFocus
              required
              name="itemname"
              label="Wish Name"
              value={itemname}
              onChange={(e) => {
                setItemname(e.target.value);
                if (errors.itemname) {
                  setErrors((prev) => ({ ...prev, itemname: undefined }));
                }
              }}
              error={!!errors.itemname}
              helperText={
                errors.itemname ??
                `${itemname.trim().length}/${ITEM_NAME_MAX_LENGTH}`
              }
              fullWidth
            />
            <TextField
              required
              name="price"
              label="Price"
              type="number"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                if (errors.price) {
                  setErrors((prev) => ({ ...prev, price: undefined }));
                }
              }}
              error={!!errors.price}
              helperText={errors.price}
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