'use client'

import { useOptimistic, useState } from "react";
import { ItemClientObject, ItemObject } from "../../../api/src/util/dbschema";
import { addItemAction, deleteItemAction, updateItemAction } from "@/app/wishlist/actions";
import { Box, Button, Snackbar, Stack } from "@mui/material";
import WishlistCard from "./wishlistcard";
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import AddWishDialog from "./wishdialog";

type Item = ItemClientObject & {pending?: boolean};
type OptimisticAction = | {type: 'add'; item: Item} 
                        | {type: 'remove'; id: string} 
                        | {type: 'update'; id: string; changes: Pick<Item, 'itemname' | 'price'> };


                        
export default function WishlistList({items}: {items: ItemClientObject[]} 
) {
    const [optimisticItems, applyOptimistic] = useOptimistic(
        items,
        (current: Item[], action: OptimisticAction) => {
        switch (action.type) {
            case 'add':
            return [...current, action.item];
            case 'remove':
            return current.filter((i) => i.id !== action.id);
            case 'update':
            return current.map((i) =>
                i.id === action.id ? { ...i, ...action.changes, pending: true } : i,
            );
        }
        },
    );
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Item | null>(null);   // null = режим добавления
    const [error, setError] = useState<string>();

    function openAdd() {
        setEditing(null);
        setOpen(true);
    }

    function openEdit(item: Item) {
        setEditing(item);
        setOpen(true);
    }

    async function sendAddData(formData: FormData) {
        applyOptimistic({
        type: 'add',
        item: {
            id: `temp-${crypto.randomUUID()}`,
            itemname: String(formData.get('itemname')),
            price: Number(formData.get('price')),
            pending: true,
        },
        });
        const res = await addItemAction(formData);
        if (res?.error) setError(res.error);
    }
    async function sendEditData(id: string, formData: FormData) {
        applyOptimistic({
        type: 'update',
        id,
        changes: {
            itemname: String(formData.get('itemname')),
            price: Number(formData.get('price')),
        },
        });
        const res = await updateItemAction(id, formData);
        if (res?.error) setError(res.error);
    }
    async function remove(id: string) {
        applyOptimistic({ type: 'remove', id });
        await deleteItemAction(id);
    }
    return (
       <Box sx={{ width: '100%' }}>
            <Box sx={{ width: 'min(100%, 900px)', mx: 'auto' }}>
                <Stack direction="row" sx={{ justifyContent: 'flex-end', pb: 1 }}>
                    <Button
                    variant="outlined"
                    color="success"
                    startIcon={<AddOutlinedIcon />}
                    onClick={openAdd}
                    >
                    Add Wish
                    </Button>
                </Stack>

                <Stack
                    spacing={1.5}
                    sx={{
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: '12px',
                    width: '100%',
                    p: { xs: 1, sm: 2 },
                    boxSizing: 'border-box',
                    }}
                >
                    {optimisticItems.map((item) => (
                    <WishlistCard
                        key={item.id}
                        {...item}
                        onEdit={() => openEdit(item)}
                        onDelete={remove}
                    />
                    ))}
                </Stack>
            </Box>

            <AddWishDialog
            key={editing?.id ?? 'new'}
            open={open}
            onClose={() => setOpen(false)}
            initialValues={editing ?? undefined}
            onSubmit={editing ? (fd) => sendEditData(editing.id, fd) : sendAddData}
            />
            <Snackbar
            open={!!error}
            autoHideDuration={4000}
            onClose={() => setError(undefined)}
            message={error}
            />
        </Box>
    )
}