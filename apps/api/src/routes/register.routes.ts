import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { CreateItemBody, ItemListResponse, ItemParams, ItemResponse, RegisterForm, RegisterResponse } from '@webserver-kurs/contracts';
import type { ItemService } from '../services/items.service';
import type { RegisterService } from '../services/register.service';


export const registerRoutes = (service: RegisterService) =>
  new Hono()
    .post('/', zValidator('json', RegisterForm), async (c) => {
      const body = c.req.valid('json');
      const user = await service.register(body);
      return c.json(RegisterResponse.parse(user));
    });