import { Hono } from 'hono';
import { czValidator } from '../util/validatorwrap';
import { CreateItemBody, ItemListResponse, ItemParams, ItemResponse, RegisterForm, AuthResponse, LoginForm } from '@webserver-kurs/contracts';
import type { ItemService } from '../services/items.service';
import type { AuthService } from '../services/auth.service';


export const registerRoutes = (service: AuthService) =>
  new Hono()
    .post('/register', czValidator('json', RegisterForm), async (c) => {
      const body = c.req.valid('json');
      const user = await service.register(body);
      return c.json(AuthResponse.parse(user));
    })
    .post('/login', czValidator('json', LoginForm), async (c) => {
      const body = c.req.valid('json');
      const user = await service.login(body);
      return c.json(AuthResponse.parse(user));
    });