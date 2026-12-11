import { serve } from '@hono/node-server';
import { env } from './env';
import { buildApp } from './app';
import { MemoryItemRepository } from './infra/memory-items.repository';
import { ItemService } from './services/items.service';
import { AuthService } from './services/auth.service';

//Dependency inj.. BUILD HERE!!!
const itemService = new ItemService(new MemoryItemRepository());
const registerService = new AuthService();
const app = buildApp({ 
  itemService,
  registerService

 });

serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`API listening on http://localhost:${info.port}`);
});