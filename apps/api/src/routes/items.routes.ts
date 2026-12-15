import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { CreateItemBody, ItemListResponse, ItemParams, ItemResponse } from '@webserver-kurs/contracts';
import type { AuthService } from '../services/auth.service';
import { czValidator } from '../util/validatorwrap';
import { ItemSchema, SessionCookieSchema } from '../util/dbschema';
import { hashSession } from './auth.routes';
import type { ItemService } from '../services/items.service';

export const itemRoutes = (service: AuthService, itemservice: ItemService) => 
    new Hono()
    .post('/add', czValidator('cookie', SessionCookieSchema), czValidator('json', ItemSchema), async (c) => {
        const sessionCookie = c.req.valid('cookie');
        const body = c.req.valid('json');
        const userid = await service.getUserIDbyCookie(hashSession(sessionCookie.session_id))
        console.log(`USER_ID = ${userid}`);
        return c.json({"ddd": "dddd"}, 200);
    })
