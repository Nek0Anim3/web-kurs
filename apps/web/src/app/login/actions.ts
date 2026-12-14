'use server'
import { cookies } from "next/headers"
import {redirect} from "next/navigation"
import { LoginForm} from "@webserver-kurs/contracts"
import { API_URL } from "../../../next.config";

export async function loginAction(_prev: {error?: string} | undefined, formData: FormData) {
    console.log("LOGIN ACTION: Parsing form")
    console.log(formData)
    const parsed = LoginForm.safeParse({
        email: formData.get('email'),
        password: formData.get('password') 
    });

    if (!parsed.success) return {error: 'Check the form'};

    const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(parsed.data),
        cache: 'no-store'
    })
    console.log(res.status)
    if (!res.ok) return {error: 'Invalid email or pass'};
    const rawCookieData = res.headers.getSetCookie().find((c) => c.startsWith('session_id'));
    if (!rawCookieData) return {error: 'Cant start session'};
    const value = rawCookieData.split(';')[0]!.slice('session_id='.length);
    const maxAge = Number(/max-age=(\d+)/i.exec(rawCookieData)?.[1]);

    (await cookies()).set('session_id', value, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        ... (maxAge ? {maxAge} : {}),
    });
    redirect('/wishlist')
}