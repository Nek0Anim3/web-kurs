import { serve } from '@hono/node-server';
import { env } from './env';
import { buildApp } from './app';
import { MemoryItemRepository } from './infra/memory-items.repository';
import { ItemService } from './services/items.service';

// Composition root: единственное место, где всё собирается
const itemService = new ItemService(new MemoryItemRepository());
const app = buildApp({ itemService });

serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`API listening on http://localhost:${info.port}`);
});