import { randomUUID } from 'node:crypto';
import type { Item, ItemRepository } from '../services/items.service';
//dont needdat
// export class MemoryItemRepository implements ItemRepository {
//   private items = new Map<string, Item>();

//   async list() {
//     return [...this.items.values()];
//   }

//   async get(id: string) {
//     return this.items.get(id);
//   }

//   async insert(title: string) {
//     const item = { id: randomUUID(), title };
//     this.items.set(item.id, item);
//     return item;
//   }
// }