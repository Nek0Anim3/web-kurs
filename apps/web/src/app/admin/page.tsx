import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation";

export default async function AdminPage() {
    const user = await getCurrentUser();
    if (!user) redirect('/login');
    if (user.role !== 'admin') redirect('/wishlist');
    return(
        <main>
            
            <h1>This is a LOGIN page</h1>
        </main>
    )

}