'use client'

import { Box, Card, CardContent, IconButton, Typography } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { deleteItemAction } from "@/app/wishlist/actions";
import { useTransition } from "react";

type WishlistCardProps = {
    id: string,
    itemname: string,
    price: number,
    pending?: boolean,
    onEdit: () => void,
    onDelete: (id: string) => Promise<void>
}

export default function WishlistCard({id, itemname, price, pending, onEdit, onDelete}: WishlistCardProps) {
  const [isPending, startTransition] = useTransition();
  const busy = pending || isPending;
  return (
    <Card variant="outlined" sx={{ width: '100%', minWidth: 0 }}>
      <CardContent
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h6" sx={{ overflowWrap: 'anywhere' }}>
            {itemname}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {price} UAH
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', flexShrink: 0 }}>
          <IconButton
            color="error"
            onClick={() =>
              startTransition(async () => {
                await onDelete(id);
              })
            }
          >
            <DeleteIcon />
          </IconButton>
          <IconButton color="primary" disabled={busy} onClick={onEdit}>
            <EditIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}