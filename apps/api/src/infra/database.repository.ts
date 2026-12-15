import { RegisterForm, UserDocument } from "@webserver-kurs/contracts";
import {ItemSchema, SessionSchema, type ItemObject, type ItemObjectDB} from '../util/dbschema'
import { MongoClient } from "mongodb";
import {z} from 'zod'

const client = new MongoClient(process.env.MONGO_URI!);
try {
    await client.connect();
    console.log(`(Database) Success, connected to DB!`)
}
catch (error) {
    console.log(`(Database) Failed to connect to DB! Check ip, port, server status`)
}
const db = client.db('wishlistapp');

export const SessionCollection = db.collection<SessionSchema>('sessions');
export const RegisterCollection = db.collection<UserDocument>('registers');
export const ItemCollection = db.collection<ItemObjectDB>('wishlists');
//unique mail for each doc.. E11000 catch
await RegisterCollection.createIndex({ email: 1 }, { unique: true });  

await SessionCollection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
// await SessionCollection.createIndex({ sessionHash: 1 }, { unique: true });
// await SessionCollection.createIndex({ email: 1 }, { unique: true });  

