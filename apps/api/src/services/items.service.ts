import type { CreateItemBody } from '@webserver-kurs/contracts';
import type { ItemObject } from '../util/dbschema';

export class NotFoundError extends Error {}

export class ItemService {
    async addItem(item: ItemObject) {
      
    }

}