import { Hono } from 'hono';
import { setCookie } from 'hono/cookie';
import { czValidator } from '../util/validatorwrap';
import { RegisterForm, AuthResponse, LoginForm } from '@webserver-kurs/contracts';
import type { AuthService } from '../services/auth.service';
import { createHash } from 'node:crypto';

const SESSION_TTL = 60 * 60 * 24 * 7;

//util func for hashing
function hashSession(session: string): string {
  return createHash('sha256').update(session).digest('hex');
}

export const registerRoutes = (service: AuthService) =>
  new Hono()
    .post('/register', czValidator('json', RegisterForm), async (c) => {
      const body = c.req.valid('json');
      const user = await service.register(body);
      if ('success' in user && !user.success) {
        return c.json(AuthResponse.parse(user), 409);
      }
      return c.json(AuthResponse.parse(user), 200);
    })
    .post('/login', czValidator('json', LoginForm), async (c) => {
      const body = c.req.valid('json');
      const user: AuthResponse = await service.login(body);
      if ('success' in user && !user.success) {
        return c.json(AuthResponse.parse(user), 409);
      }

      //cookie session token
      const sessionId = crypto.randomUUID()
      setCookie(c, 'session_id', sessionId, {
        path: '/',
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Lax',
        maxAge: SESSION_TTL
      })
      const expiresAt = new Date(Date.now() + SESSION_TTL * 1000);
      await service.saveSessionUUID({
        _id: hashSession(sessionId),
        expiresAt: expiresAt
      });
      return c.json(AuthResponse.parse(user), 200);
    });