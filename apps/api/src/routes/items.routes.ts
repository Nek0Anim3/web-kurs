import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { CreateItemBody, ItemListResponse, ItemParams, ItemResponse } from '@webserver-kurs/contracts';
import type { AuthService } from '../services/auth.service';
import { czValidator } from '../util/validatorwrap';
import { ItemSchema, SessionCookieSchema } from '../util/dbschema';

export const itemRoutes = (service: AuthService) => {
    new Hono()
    .post('/add', czValidator('cookie', SessionCookieSchema), czValidator('json', ItemSchema), async (c) => {
        const sessionCookie = c.req.valid('cookie');
        const body = c.req.valid('json');

        console.log(sessionCookie.session_id);
    })
}