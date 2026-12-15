'use client'

import { Box, Button, Card, CardContent, IconButton, Typography } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

type WishlistCardProps = {
    id: string,
    itemname: string,
    price: number
}

export default function WishlistCard({id, itemname, price}: WishlistCardProps) {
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

            <IconButton color="error"><DeleteIcon></DeleteIcon></IconButton>
          </CardContent>
          
        </Card>
    );
}