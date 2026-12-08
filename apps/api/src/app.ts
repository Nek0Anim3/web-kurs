import { Hono } from 'hono';
import { itemRoutes } from './routes/items.routes';
import { NotFoundError, type ItemService } from './services/items.service';

export function buildApp(deps: { itemService: ItemService }) {
  const app = new Hono().basePath('/api').route('/items', itemRoutes(deps.itemService));

  // Единое место, где доменные ошибки превращаются в HTTP-статусы
  app.onError((err, c) => {
    if (err instanceof NotFoundError) {
      return c.json({ code: 'not_found', message: err.message }, 404);
    }
    console.error(err);
    return c.json({ code: 'internal_error', message: 'Internal server error' }, 500);
  });

  return app;
}

// Только тип: именно его импортирует фронтенд (через import type)
export type AppType = ReturnType<typeof buildApp>;