import PageHeader from "@/components/pageheader";
import { getCurrentUser } from "@/lib/auth";
import { Box, Button, Stack } from "@mui/material";
import { redirect } from "next/navigation";
import WishlistList from "@/components/wishlistmap";
import { API_URL } from "../../../next.config";
import { cookies } from "next/headers";
import { ItemClientList, ItemClientObject, ItemClientSchema } from "../../../../api/src/util/dbschema";

export default async function WishlistPage() {
    const cookieStore = await cookies();
    const user = await getCurrentUser();
    if (!user) {
        redirect('/login');
    }
    
    const res = await fetch(`${API_URL}/api/items/get`, {
        headers: {
            Cookie: cookieStore.toString(),
        },
        cache: 'no-store'
    });
    let itemsList: ItemClientObject[] = [];

    if (res) {
        const json = await res.json();
        itemsList = ItemClientList.parse(json);
    }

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