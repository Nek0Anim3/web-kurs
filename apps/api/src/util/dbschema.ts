import {z} from 'zod'
import { ObjectId } from 'mongodb';
//session schema for db/server
export const SessionSchema = z.object({_id: z.string().max(64), userid: z.instanceof(ObjectId), expiresAt: z.date()});
export const SessionCookieSchema = z.object({session_id: z.uuid(),});

export type SessionSchema = z.infer<typeof SessionSchema>;
export type SessionCookie = z.infer<typeof SessionCookieSchema>;

export const ItemName = z.string().min(1).max(50).regex(
    /^[\p{Script=Cyrillic}\p{Script=Latin}0-9\s.,!?'"()\-:;/@#$%&*+=_]+$/u,
    "Only Cyrillic, Latin, numbers, and standard punctuation are allowed"
  );;
export const ItemPrice = z.number();
export const ItemSchema = z.object({itemname: ItemName, price: ItemPrice}).strict();
export const ItemSchemaDB = z.object({itemname: ItemName, price: ItemPrice, ownerid: z.string()});
export type ItemObject = z.infer<typeof ItemSchema>;
export type ItemObjectDB = z.infer<typeof ItemSchemaDB>;
export const ItemIDSchema = z.object({_id: z.string()})
export type ItemIDType = z.infer<typeof ItemIDSchema>;
export const ItemClientSchema = z.object({id: z.string(), itemname: ItemName, price: ItemPrice});
export type ItemClientObject = z.infer<typeof ItemClientSchema>;
export const ItemClientList = z.array(ItemClientSchema); 

export const EmailTestSchema = z.object({email: z.email(), nickname: z.string()})
export type EmailTestType = z.infer<typeof EmailTestSchema>;