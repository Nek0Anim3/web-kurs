import { getCurrentUser } from "@/lib/auth"
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function AdminPage() {
    const user = await getCurrentUser();
    if (!user) redirect('/login');
    if (user.role !== 'admin') redirect('/wishlist');
    return(
        <main>
            
            <h1>This is an ADMIN page</h1>

        </main>
    )

}