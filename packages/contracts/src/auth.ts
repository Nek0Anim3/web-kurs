import {email, uuid, z} from 'zod'

export const Username = z.string().trim().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/, 'Only letters, nums, underscore');
export const Email = z.email("Incorrect email").trim().toLowerCase();
export const Password = z.string().min(8).max(64);

export const RegisterForm = z.object({username: Username, email: Email, password: Password}).strict();
export const RegisterResponse = z.object({id: z.uuid(), username: z.string(), email: z.string()}).strict();

export type RegisterForm = z.input<typeof RegisterForm>;
export type RegisterResponse = z.input<typeof RegisterResponse>;
