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
  return(
        <Card
          variant="outlined"
          sx={{
            width: { xs: '100%', md: '100%' }, 
          }}
        >
          <CardContent sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <Box>
                <Typography variant="h6">{itemname}</Typography>
                <Typography variant="body2" color="text.secondary">
                {price} UAH
                </Typography>
            </Box>
            <div>
                <IconButton color="error" onClick={() => startTransition(async () => { await onDelete(id)})}><DeleteIcon/></IconButton>
                <IconButton color="primary" disabled={busy} onClick={onEdit}><EditIcon/></IconButton>
            </div>
            
            
          </CardContent>
          
        </Card>
    );
}