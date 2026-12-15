import type { CreateItemBody } from '@webserver-kurs/contracts';
import type { ItemObject, ItemObjectDB } from '../util/dbschema';
import { ItemCollection } from '../infra/database.repository';

export class NotFoundError extends Error {}

export class ItemService {
    async addItem(item: ItemObjectDB) {
      const res = await ItemCollection.insertOne(item);
      if (res) return true;
      else return false;
    }

}