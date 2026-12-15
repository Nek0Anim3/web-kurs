'use client'

import { logoutAction } from "@/app/wishlist/actions";
import { Box, Button, Menu, MenuItem, Typography } from "@mui/material"
import { useState } from "react";

type PageHeaderProps = {
    username: string
}



export default function PageHeader({username}: PageHeaderProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleAction = () => {

        handleClose();
    };


    return (
        <Box component="header" sx={{
            px: 3,
            py: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: 1,
            borderColor: 'divider',
            bgcolor: 'background.paper',}}>
            <Typography>Wishlists</Typography>
            <div>
                <Button
                    variant="text"
                    onClick={handleClick}
                    sx={{
                    textTransform: 'none', // Prevents all-caps
                    p: 0,                  // Removes extra button padding
                    minWidth: 'auto',
                    color: 'text.primary',
                    '&:hover': {
                        backgroundColor: 'transparent',
                        textDecoration: 'underline',
                    },
                    }}
                    >
                    {username}
                    </Button>

                    {/* Dropdown Menu */}
                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'right',
                        }}
                        transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                        }}
                    >
                        <MenuItem onClick={logoutAction}>
                        <Button variant="contained" color="error" size="small" fullWidth>
                            Log Out
                        </Button>
                        </MenuItem>
                    </Menu>
            </div>
            
            
        </Box>
    )
    
}