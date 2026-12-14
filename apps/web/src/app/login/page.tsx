import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation";
import styles from './page.module.css'
export default async function LoginPage() {
    const user = await getCurrentUser();
    if (user) redirect('/wishlist');
    return(
        <main>
            <div className={styles.loginform}>
                
            </div>
        </main>
    )

}