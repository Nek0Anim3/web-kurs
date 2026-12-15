'use client'

import { Box, Button, Card, CardContent, Typography } from "@mui/material";

type WishlistCardProps = {
    id: string,
    title: string,
    price: number
}

export default function WishlistCard({id, title, price}: WishlistCardProps) {
    return(
        <Card
          variant="outlined"
          sx={{
            width: { xs: '100%', md: '100%' }, 
          }}
        >
          <CardContent sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <Box>
                <Typography variant="h6">{title}</Typography>
                <Typography variant="body2" color="text.secondary">
                {price} UAH
                </Typography>
            </Box>

            <Button variant="outlined">RM</Button>
          </CardContent>
          
        </Card>
    );
}