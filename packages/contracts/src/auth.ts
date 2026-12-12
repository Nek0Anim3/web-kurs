import {date, email, string, success, uuid, z} from 'zod'

export type HTTPStatusCode = 200 | 201 | 400 | 401 | 403 | 404 | 409 | 500;
//error codes enum
export const ERROR_MAP = {
  OK: { message: 'Success', status: 200 },
  EMAIL_EXIST: { message: 'Email is claimed', status: 409 },
  VALIDATION_ERROR: { message: 'Incorrect form data', status: 400 },
  UNDEFINED: { message: 'Something went wrong', status: 500 },
  NOTFOUND: { message: 'Not found', status: 404}
} as const satisfies Record<string, { message: string; status: HTTPStatusCode}>;

export const HTTPErrorCodeSchema = z.enum(
  Object.keys(ERROR_MAP) as [keyof typeof ERROR_MAP, ...(keyof typeof ERROR_MAP)[]]
);

export type HTTPErrorCode = z.infer<typeof HTTPErrorCodeSchema>;

export const Username = z.string().trim().min(3).max(50).regex(/^[a-zA-Z0-9_]+$/, 'Only letters, nums, underscore');
export const Email = z.email("incorrect mail").trim().toLowerCase();
export const Password = z.string().min(8).max(64);

export const RegisterForm = z.object({username: Username, email: Email, password: Password}).strict();
//for db additional field
export const UserDocument = RegisterForm.extend({role: z.enum(['user', 'admin']).default('user')});

//session schema for db/server
export const SessionSchema = z.object({_id: z.string().max(64), email: Email, expiresAt: z.date()});
export const SessionCookieSchema = z.object({session_id: z.uuid(),});

export const AuthResponse = z.discriminatedUnion('success', [
  z.object({
    success: z.literal(true),
    status: z.literal('OK'),
    username: z.string(),
    role: z.enum(['user', 'admin'])
  }),
  z.object({
    success: z.literal(false),
    status: HTTPErrorCodeSchema
  }),
]);

export const LoginForm = z.object({email: Email, password: Password}).strict(); 

export type RegisterForm = z.input<typeof RegisterForm>;
export type AuthResponse = z.infer<typeof AuthResponse>;
export type LoginForm = z.input<typeof LoginForm>;
export type UserDocument = z.infer<typeof UserDocument>;
export type SessionSchema = z.infer<typeof SessionSchema>;
export type SessionCookie = z.infer<typeof SessionCookieSchema>;