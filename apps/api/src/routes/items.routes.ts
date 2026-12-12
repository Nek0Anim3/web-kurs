import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { CreateItemBody, ItemListResponse, ItemParams, ItemResponse } from '@webserver-kurs/contracts';
import type { ItemService } from '../services/items.service';

//considered AI slop! Will remake this service to real CRUD operations with DB... 

// export const itemRoutes = (service: ItemService) =>
//   new Hono()
//     .get('/', async (c) => {
//       const items = await service.list();
//       return c.json(ItemListResponse.parse({ items }));
//     })
//     .get('/:id', zValidator('param', ItemParams), async (c) => {
//       const { id } = c.req.valid('param');
//       return c.json(ItemResponse.parse(await service.getById(id)));
//     })
//     .post('/', zValidator('json', CreateItemBody), async (c) => {
//       const body = c.req.valid('json');
//       return c.json(ItemResponse.parse(await service.create(body)), 201);
//     });