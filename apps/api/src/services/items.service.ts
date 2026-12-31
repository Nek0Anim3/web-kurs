import type { ItemClientObject, ItemObjectDB } from '../util/dbschema';
import { ItemCollection } from '../infra/database.repository';
import { ObjectId } from 'mongodb';
import { success } from 'zod';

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
    async removeItem(id: string, ownerid: string) {
      const objid = new ObjectId(id);
      const item = await ItemCollection.findOne({ownerid: ownerid});
      if (!item) return {success: false};
      const isOwner = (item._id === new ObjectId(id)) ? true : false;
      if (!isOwner) return {success: false};
      const res = await ItemCollection.findOneAndDelete({_id: objid});
      if (!res) return {success: false};
      return {success: true};
    }
    async updateItem(data: ItemClientObject) {
      const {id, ...updateFields} = data;
      const objid = new ObjectId(data.id);
      const res = await ItemCollection.findOneAndUpdate(
        { _id: objid },
        {
          $set: updateFields,
        },
        {
          returnDocument: "after",
        }
      ); 
      if (!res) return false;
      return true;
    }
}