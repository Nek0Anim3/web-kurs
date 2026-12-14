import 'server-only';
import {cache} from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AuthResponse } from '@webserver-kurs/contracts';
import { API_URL } from '../../next.config';

export const getCurrentUser = cache(async () => {
    const sessId = (await cookies()).get('session_id')?.value;
    if (!sessId) return null; //no cookie :(

    try {
        const res = await fetch(`${API_URL}/api/auth/me`, {
            headers: { cookie: `session_id=${sessId}`},
            cache: 'no-store'
        });

        if (!res.ok) return null;

        const parsedRes = AuthResponse.safeParse(await res.json());
        if (!parsedRes || !parsedRes.data?.success) return null;

        return {username: parsedRes.data.username, role: parsedRes.data.role};
    }
    catch {
        return null; //if API not available
    }
})

export async function requestUser() {
    const user = await getCurrentUser();
    if (!user) {
        redirect('/login');
    }
    return user;
}

export async function requestAdmin() {
    const user = await getCurrentUser();
    if (!user) {
        redirect('/login');
    }
    if (user.role !== 'admin') redirect('/wishlist');
    return user;
}