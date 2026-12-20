'use server'
import { cookies } from "next/headers"
import {redirect} from "next/navigation"
import { API_URL } from "../../../next.config";
import { ItemSchema } from "../../../../api/src/util/dbschema";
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

export async function addItemAction(formData: FormData) {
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
    revalidatePath('/wishlist');
}

export async function deleteItemAction(id: string) {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session_id');
    console.log("addItemAction calling");
    
    if (!sessionCookie) return { error: 'Not authorized' };
    const res = await fetch(`${API_URL}/api/items/remove`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        cookie: `session_id=${sessionCookie.value}`,  
    },
    body: JSON.stringify({_id: id}),              
    cache: 'no-store',
    });
    
    if (!res.ok) return { error: 'Could not delete item' };
    console.log("Removed item!")
    revalidatePath('/wishlist');
}

export async function updateItemAction(id: string, formData: FormData) {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('session_id');
    console.log("updateItemAction calling");
    
    if (!sessionCookie) return { error: 'Not authorized' };
    const res = await fetch(`${API_URL}/api/items/update`, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        cookie: `session_id=${sessionCookie.value}`,  
    },
    body: JSON.stringify({id: id, itemname: formData.get('itemname'), price: Number(formData.get('price'))}),              
    cache: 'no-store',
    });
    if (!res.ok) return { error: 'Could not update item' };
    console.log("Updated item!")
    revalidatePath('/wishlist');
}