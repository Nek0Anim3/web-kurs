import { Hono } from 'hono';
import { NotFoundError, type ItemService } from './services/items.service';
import { registerRoutes } from './routes/auth.routes';
import type { AuthService } from './services/auth.service';
import { itemRoutes } from './routes/items.routes';
import type { EmailService } from './services/email.service';
import { emailRoutes } from './routes/email.routes';

export function buildApp(deps: { registerService: AuthService, itemService: ItemService, emailService: EmailService }) {
  const app = new Hono().basePath('/api')
  .route('/auth', registerRoutes(deps.registerService))
  .route('/items', itemRoutes(deps.registerService, deps.itemService))
  .route('/email', emailRoutes(deps.emailService))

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