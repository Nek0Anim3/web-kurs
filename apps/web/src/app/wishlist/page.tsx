import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function WishlistPage() {
    const user = await getCurrentUser();
    
    if (!user) {
        redirect('/login');
    }
    
    return(
        <main>
            <h1>This is a wishlist page</h1>
        </main>
    )

}