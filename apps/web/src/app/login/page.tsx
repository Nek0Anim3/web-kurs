import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation";
import styles from './page.module.css'
import { Container, TextField } from "@mui/material";
import LoginForm from "@/components/loginform";
export default async function LoginPage() {
    const user = await getCurrentUser();
    if (user) redirect('/wishlist');
    return(
        <Container>
            <LoginForm></LoginForm>
        </Container>
    )

}