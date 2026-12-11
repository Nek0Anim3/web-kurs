import {email, success, uuid, z} from 'zod'

export const Username = z.string().trim().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/, 'Only letters, nums, underscore');
export const Email = z.email("incorrect mail").trim().toLowerCase();
export const Password = z.string().min(8).max(64);

export const RegisterForm = z.object({username: Username, email: Email, password: Password}).strict();
export const RegisterResponse = z.union([
    z.object({username: Username}),
    z.object({success: z.boolean(), status: z.enum(['OK', 'EMAIL_EXIST', 'UNDEFINED'])}) //maybe some other codes will be later
])


export type RegisterForm = z.input<typeof RegisterForm>;
export type RegisterResponse = z.input<typeof RegisterResponse>;
