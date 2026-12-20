'use server'
import { cookies } from "next/headers"
import {redirect} from "next/navigation"
import { AuthResponse, LoginForm, RegisterForm} from "@webserver-kurs/contracts"
import { API_URL } from "../../../next.config";

export type RegisterState =
  | { error?: 'EMAIL_TAKEN' | 'FAILED'; email?: string }
  | undefined;

export async function registerAction(_prev: {error?: string} | undefined, formData: FormData): Promise<RegisterState> {
    console.log("PARSING REG FORM");
    const mail = formData.get('email');
    if (!mail) return {error: 'FAILED'};
    const parsed = RegisterForm.safeParse({
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password')
    })
    if (!parsed.success) return {error: 'FAILED'}
    console.log("Parsed Success REG");

    const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(parsed.data),
        cache: 'no-store'
    })
    console.log(`REG RES: ${res.status}`)
    if (res.status === 409) return { error: 'EMAIL_TAKEN', email: String(mail)};
    if (!res.ok) return {error: 'FAILED'};
    const resData = AuthResponse.safeParse(res.json());
    if (!resData) return {error: 'FAILED'}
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