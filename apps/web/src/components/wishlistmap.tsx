'use client'

import React, { useOptimistic, useState } from "react";
import { ItemClientObject, ItemObject } from "../../../api/src/util/dbschema";
import { addItemAction } from "@/app/wishlist/actions";
import { Box, Button, Stack } from "@mui/material";
import WishlistCard from "./wishlistcard";
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import AddWishDialog from "./wishdialog";

type Item = ItemClientObject & {pending?: boolean};
type OptimisticAction = | {type: 'add'; item: Item} | {type: 'remove'; id: string};

export default function WishlistList({items}: {items: ItemClientObject[]} 
) {
    const [optimisticItems, applyOptimistic] = useOptimistic(items, (current: Item[], action: OptimisticAction) => action.type === 'add' ? [...current, action.item] : current.filter((i) => i.id !== action.id))

    async function add(formData: FormData) {
        applyOptimistic({
          type: 'add',
          item: {
            id: `temp-${crypto.randomUUID()}`,
            itemname: String(formData.get('title')),
            price: Number(formData.get('price')),
            pending: true,
          },
        });
        await addItemAction(formData);
    }

    const [open, setOpen] = useState(false);

    return (
        <Box>
            <Stack>
                <Stack direction="row" spacing={1} sx={{justifyContent: "flex-end", pb: 1}}>
                    <Button variant="outlined" color="success" startIcon={<AddOutlinedIcon />} onClick={() => setOpen(true)}>Add Wish</Button>
                </Stack>
                <Stack spacing={1.5} sx={{border: 1, borderRadius: '12px', width: '150vh', padding: '16px', borderColor: 'divider'}}>
                    {optimisticItems.map((item) => (
                        <WishlistCard key={item.id} {...item}/>
                    ))}
                </Stack>
            </Stack>
            <AddWishDialog
                open={open}
                onClose={() => setOpen(false)}
                onAddWish={(newWish) => {
                console.log('Added:', newWish);
                }}
            />
        </Box>

    )
}