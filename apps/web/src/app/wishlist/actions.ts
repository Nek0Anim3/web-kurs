'use server'
import { cookies } from "next/headers"
import {redirect} from "next/navigation"
import { API_URL } from "../../../next.config";

export async function logoutAction() {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session_id');
    console.log(`Triggered Logout, DATA: ${sessionCookie?.value}`)
    if (!sessionCookie) return;
    const res = await fetch(`${API_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
            Cookie: `session_id=${sessionCookie.value}`
        }
    }).catch(() => {
        console.log(`Error fetching server, logging out locally`)
    })

    cookieStore.delete('session_id');
    redirect('/')
}