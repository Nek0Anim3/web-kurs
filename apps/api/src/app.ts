import { Hono } from 'hono';
import { itemRoutes } from './routes/items.routes';
import { NotFoundError, type ItemService } from './services/items.service';
import { registerRoutes } from './routes/register.routes';
import type { RegisterService } from './services/register.service';

export function buildApp(deps: { itemService: ItemService, registerService: RegisterService }) {
  const app = new Hono().basePath('/api')
  .route('/items', itemRoutes(deps.itemService))
  .route('/register', registerRoutes(deps.registerService))

  app.onError((err, c) => {
    if (err instanceof NotFoundError) {
      return c.json({ code: 'not_found', message: err.message }, 404);
    }
    console.error(err);
    return c.json({ code: 'internal_error', message: 'Internal server error' }, 500);
  });

  return app;
}

export type AppType = ReturnType<typeof buildApp>;