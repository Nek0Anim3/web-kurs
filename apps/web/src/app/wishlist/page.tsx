import PageHeader from "@/components/pageheader";
import WishlistCard from "@/components/wishlistcard";
import { getCurrentUser } from "@/lib/auth";
import { Box, Button, Stack } from "@mui/material";
import { redirect } from "next/navigation";
import { addItemAction } from "./actions";
import WishlistList from "@/components/wishlistmap";


export default async function WishlistPage() {
    const user = await getCurrentUser();
    
    //const [state, formAction, isPending] = useActionState(addItemAction,undefined);

    if (!user) {
        redirect('/login');
    }
    
    const itemsList = [
        {id: "1", itemname: "Bass Amp", price: 9343},
        {id: "2", itemname: "Israel Flag", price: 211},
        {id: "3", itemname: "Президент виктор янукович", price: 0},
        {id: "4", itemname: "Футболка с потужным", price: 800},
        {id: "5", itemname: "Everlasting Summer: Bright Side в виде пластинки", price: 2199}
    
    ]

    return(
        <main>
            <PageHeader username={user.username}/>
            <Box sx={{
                minHeight: '100dvh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'flex-start',
                pt: 6,
                pb: 4,
            }}>
            <WishlistList items={itemsList}></WishlistList>

            </Box>            

        </main>
    )

}