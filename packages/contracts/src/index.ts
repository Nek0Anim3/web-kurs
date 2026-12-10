import { z } from 'zod';

export const CreateItemBody = z.object({ title: z.string().min(1).max(100) }).strict();
export const ItemParams = z.object({ id: z.uuid() });
export const ItemResponse = z.object({ id: z.uuid(), title: z.string() });
export const ItemListResponse = z.object({ items: z.array(ItemResponse) });
export const ErrorResponse = z.object({ code: z.string(), message: z.string() });

export type CreateItemBody = z.infer<typeof CreateItemBody>;
export type ItemResponse = z.infer<typeof ItemResponse>;
export type ItemListResponse = z.infer<typeof ItemListResponse>;
export type ErrorResponse = z.infer<typeof ErrorResponse>;

export * from './auth';