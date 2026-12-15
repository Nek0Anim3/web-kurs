import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { CreateItemBody, ItemListResponse, ItemParams, ItemResponse } from '@webserver-kurs/contracts';
import type { AuthService } from '../services/auth.service';
import { czValidator } from '../util/validatorwrap';
import { ItemClientSchema, ItemSchema, SessionCookieSchema } from '../util/dbschema';
import { hashSession } from './auth.routes';
import type { ItemService } from '../services/items.service';
import { error } from 'console';

export const itemRoutes = (service: AuthService, itemservice: ItemService) => 
    new Hono()
    .post('/add', czValidator('cookie', SessionCookieSchema), czValidator('json', ItemSchema), async (c) => {
        const sessionCookie = c.req.valid('cookie');
        console.log(sessionCookie.session_id)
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
