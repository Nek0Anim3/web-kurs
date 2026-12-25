import { Hono } from 'hono';
import { czValidator } from '../util/validatorwrap';
import { EmailTestSchema } from '../util/dbschema';
import type { EmailService } from '../services/email.service';

export const emailRoutes = (service: EmailService) =>
  new Hono()
    .post('/testmail', czValidator('json', EmailTestSchema), async (c) => {
        const body = c.req.valid('json');
        await service.sendEmail(body);
        return c.json({"success": true}, 200);
    })