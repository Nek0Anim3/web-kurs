import { Hono } from 'hono';
import type { AuthService } from '../services/auth.service';
import { czValidator } from '../util/validatorwrap';
import { ItemClientSchema, ItemIDSchema, ItemSchema, SessionCookieSchema } from '../util/dbschema';
import { hashSession } from './auth.routes';
import type { ItemService } from '../services/items.service';
import { requireAuth, userRateLimit } from '../http/ratelimiter';


export const itemRoutes = (service: AuthService, itemservice: ItemService) => {
    
    const auth = requireAuth(service);
    const writeLimit = userRateLimit({ limit: 20, windowMs: 60_000 });  

    return new Hono()
    .post('/add', auth, writeLimit, czValidator('cookie', SessionCookieSchema), czValidator('json', ItemSchema), async (c) => {
        const sessionCookie = c.req.valid('cookie');
        const body = c.req.valid('json');
        if (!sessionCookie) return c.json({"success": false}, 400);
        const userid = await service.getUserIDbyCookie(hashSession(sessionCookie.session_id))
        if (!userid) return c.json({"error": "Failed to find userid"}, 404)
        const result = await itemservice.addItem({
            itemname: body.itemname,
            price: body.price,
            ownerid: userid
        })
        if (!result) return c.json({"success": false}, 409);
        return c.json({"success": true}, 200);
    })
    .get('/get', czValidator('cookie', SessionCookieSchema), async (c) => {
        const sessionCookie = c.req.valid('cookie');
        if (!sessionCookie) return c.json({"success": false}, 400);
        const userid = await service.getUserIDbyCookie(hashSession(sessionCookie.session_id))
        if (!userid) return c.json({"error": "Failed to find userid"}, 404)
        console.log(`items/get: FOUND USERID: ${userid}`);
        const itemArray = await itemservice.getAllItems(userid);
        console.log(itemArray)
        return c.json(itemArray, 200);
    })
    .post('/remove', czValidator('cookie', SessionCookieSchema), czValidator('json', ItemIDSchema), async(c) => {
        const sessionCookie = c.req.valid('cookie');
        if (!sessionCookie) return c.json({"success": false}, 400);
        const userid = await service.getUserIDbyCookie(hashSession(sessionCookie.session_id))
        if (!userid) return c.json({"error": "Failed to find userid"}, 404)
        const data = c.req.valid('json');
        const result = await itemservice.removeItem(data._id, userid);
        if (!result.success) return c.json({"success": false}, 404);
        return c.json({"success": true}, 200);
    })
    .post('/update', auth, writeLimit, czValidator('cookie', SessionCookieSchema), czValidator('json', ItemClientSchema), async (c) => {
        console.log(`/update: GOT DATA: ${c.req.json()}`)
        const sessionCookie = c.req.valid('cookie');
        if (!sessionCookie) return c.json({"success": false}, 400);
        const data = c.req.valid('json');
        const result = await itemservice.updateItem(data);
        if (!result) return c.json({success: false}, 404);
        return c.json({success: true}, 200);
    })
}


