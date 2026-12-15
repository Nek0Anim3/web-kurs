import type { CreateItemBody } from '@webserver-kurs/contracts';
import type { ItemObject } from '../util/dbschema';
import { ItemCollection } from '../infra/database.repository';

export class NotFoundError extends Error {}

export class ItemService {
    async addItem(item: ItemObject) {
      const res = await ItemCollection.insertOne(item);
      if (res) return true;
      else return false;
    }

}