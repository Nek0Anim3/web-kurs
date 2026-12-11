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
      if ('success' in user && !user.success) {
        return c.json(AuthResponse.parse(user), 409);
      }
      return c.json(AuthResponse.parse(user), 200);
    })
    .post('/login', czValidator('json', LoginForm), async (c) => {
      const body = c.req.valid('json');
      const user: AuthResponse = await service.login(body);
      if ('success' in user && !user.success) {
        return c.json(AuthResponse.parse(user), 409);
      }
      return c.json(AuthResponse.parse(user), 200);
    });