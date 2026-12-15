import PageHeader from "@/components/pageheader";
import WishlistCard from "@/components/wishlistcard";
import { getCurrentUser } from "@/lib/auth";
import { Box, Button, Stack } from "@mui/material";
import { redirect } from "next/navigation";

export default async function WishlistPage() {
    const user = await getCurrentUser();
    
    if (!user) {
        redirect('/login');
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
                <Stack>
                    <Stack direction="row" spacing={1} sx={{justifyContent: "flex-end", pb: 1}}>
                        <Button variant="contained" color="success">+</Button>
                    </Stack>

                    <Stack spacing={1.5} sx={{border: 1, borderRadius: '12px', width: '150vh', padding: '16px', borderColor: 'divider'}}>
                        <WishlistCard id="1" title="Placeholder Text" price={1010}></WishlistCard>
                        <WishlistCard id="1" title="Placeholder Text" price={1010}></WishlistCard>
                        <WishlistCard id="1" title="Placeholder Text" price={1010}></WishlistCard>
                    </Stack>
                </Stack>

            </Box>            

        </main>
    )

}