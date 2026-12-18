'use server'
import { cookies } from "next/headers"
import {redirect} from "next/navigation"
import { API_URL } from "../../../next.config";
import { UserDocument, UserIDSchema } from "@webserver-kurs/contracts";
import { ItemClientObject, ItemClientSchema, ItemSchema } from "../../../../api/src/util/dbschema";
import { revalidatePath } from "next/cache";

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

export async function addItemAction(_prev: {error?: string} | undefined, formData: FormData) {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session_id');
    console.log("addItemAction calling");
    const parsed = ItemSchema.safeParse({itemname: String(formData.get('itemname')), price: Number(formData.get('price'))})
    
    if (!sessionCookie) return { error: 'Not authorized' };
    if (!parsed) return {error: 'Data validation error'};
    console.log("addItemAction VALIDATED");
    const res = await fetch(`${API_URL}/api/items/add`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        cookie: `session_id=${sessionCookie.value}`,  
    },
    body: JSON.stringify(parsed.data),              
    cache: 'no-store',
    });
    if (!res.ok) return { error: 'Could not add item' };
    console.log("SUCCESS ADDED DATA >> CHECK DB")
    revalidatePath('/wishlist');
}