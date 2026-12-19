'use client'

import { Box, Button, Card, CardContent, IconButton, Typography } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useActionState } from "react";
import { deleteItemAction } from "@/app/wishlist/actions";

type WishlistCardProps = {
    id: string,
    itemname: string,
    price: number,
    pending?: boolean
}

export default function WishlistCard({id, itemname, price, pending}: WishlistCardProps) {
    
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
                {pending ? <IconButton color="error" disabled><DeleteIcon/></IconButton> : <IconButton color="error" onClick={() => deleteItemAction(id)}><DeleteIcon/></IconButton>}
                {pending ? <IconButton color="primary" disabled><EditIcon/></IconButton> : <IconButton color="primary"><EditIcon/></IconButton>}
            </div>
            
            
          </CardContent>
          
        </Card>
    );
}