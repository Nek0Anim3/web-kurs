'use server'
import { cookies } from "next/headers"
import {redirect} from "next/navigation"
import { AuthResponse, LoginForm, RegisterForm} from "@webserver-kurs/contracts"
import { API_URL } from "../../../next.config";
import { error } from "console";

export async function registerAction(_prev: {error?: string} | undefined, formData: FormData) {
    console.log("PARSING REG FORM");
    const parsed = RegisterForm.safeParse({
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password')
    })
    if (!parsed.success) return {error: 'Check the form'}
    console.log("Parsed Success REG");

    const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(parsed.data),
        cache: 'no-store'
    })
    console.log(`REG RES: ${res.status}`)
    if (!res.ok) return {error: 'Invalid register data, or already claimed'};
    console.log(res.body);
    console.log("NOW SEND LOGIN PLS");

    const resData = AuthResponse.safeParse(res.json());
    if (!resData) return {error: 'Invalid server data, check backend!!'}
    const email = formData.get('email');
    const pass = formData.get('password');
    const data: FormData = new FormData();
    if (email !== null && pass !== null) {
        data.append('email', email);
        data.append('password', pass)
    }
    await loginAction(undefined, data);
}


export async function loginAction(_prev: {error?: string} | undefined, formData: FormData) {
    console.log("LOGIN ACTION: Parsing form")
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