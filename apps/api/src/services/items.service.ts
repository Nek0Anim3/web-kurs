import type { CreateItemBody } from '@webserver-kurs/contracts';
import type { ItemObject, ItemObjectDB } from '../util/dbschema';
import { ItemCollection } from '../infra/database.repository';
import { ObjectId } from 'mongodb';

export class NotFoundError extends Error {}

export class ItemService {
    async addItem(item: ItemObjectDB) {
      const res = await ItemCollection.insertOne(item);
      if (res) return true;
      else return false;
    }
    async getAllItems(userid: string) {
      const res = await ItemCollection.find({ownerid: userid}).toArray();
      if (!res) return {};
      return res.map((item) => ({
        id: typeof item._id === 'string' ? item._id : item._id.toString(),
        itemname: item.itemname,
        price: item.price,
      }));
    }
    async removeItem(id: string) {
      let objid = new ObjectId(id);
      const res = await ItemCollection.findOneAndDelete({_id: objid});
      if (!res) return {success: false};
      return {success: true};
    }
}