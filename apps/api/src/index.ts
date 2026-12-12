import { serve } from '@hono/node-server';
import { env } from './env';
import { buildApp } from './app';
import { ItemService } from './services/items.service';
import { AuthService } from './services/auth.service';

//Dependency inj.. BUILD HERE!!!
const registerService = new AuthService();
const app = buildApp({ 
  registerService
 });

serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`API listening on http://localhost:${info.port}`);
});