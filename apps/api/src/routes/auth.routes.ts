import { Hono } from 'hono';
import { deleteCookie, setCookie } from 'hono/cookie';
import { czValidator } from '../util/validatorwrap';
import { RegisterForm, AuthResponse, LoginForm, UserIDSchema } from '@webserver-kurs/contracts';
import type { AuthService } from '../services/auth.service';
import { createHash } from 'node:crypto';
import { SessionCookieSchema } from '../util/dbschema';

const SESSION_TTL = 60 * 60 * 24 * 7;

//util func for hashing
export function hashSession(session: string): string {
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
      console.log("GOT FORM: " + c.req.json)
      const body = c.req.valid('json');
      const user: AuthResponse = await service.login(body);
      if ('success' in user && !user.success) {
        return c.json(AuthResponse.parse(user), 409);
      }

      //cookie session token
      const sessionId = crypto.randomUUID()
      const expiresAt = new Date(Date.now() + SESSION_TTL * 1000);
      let result = await service.saveSessionUUID({
        _id: hashSession(sessionId),
        userid: await service.getObjectID(body.email),
        expiresAt: expiresAt
      });
      if (result) {
        setCookie(c, 'session_id', sessionId, {
          path: '/',
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'Lax',
          maxAge: SESSION_TTL
        })
      }


      return c.json(AuthResponse.parse(user), 200);
    })
    .get('/me', czValidator('cookie', SessionCookieSchema), async (c) => {
      const { session_id } = c.req.valid('cookie');
      const hashedId = hashSession(session_id);
      const result: AuthResponse = await service.getMe(hashedId);
      if ('success' in result && !result.success) {
        deleteCookie(c, 'session_id', { path: '/' });
        return c.json(AuthResponse.parse(result), 401);
      }
      console.log("(Auth ME) Success validation of session token!!!")
      return c.json(AuthResponse.parse(result), 200);
    })
    .post('/logout', czValidator('cookie', SessionCookieSchema), async (c) =>{
      const { session_id } = c.req.valid('cookie');
      const hashedId = hashSession(session_id);
      const result: AuthResponse = await service.getMe(hashedId);
      if ('success' in result && result.success) {
        deleteCookie(c, 'session_id', { path: '/' });
        await service.logout(hashedId);
        console.log("(Auth Logout) User logged out")
        return c.json({status: true}, 200);
      }
      return c.json({status: false}, 400);
    }) 
    .get('/getuser', czValidator('cookie', SessionCookieSchema), async (c) => {
      const { session_id } = c.req.valid('cookie');
      const hashedId = hashSession(session_id);
      const userid = await service.getUserIDbyCookie(hashedId);

      if (userid) {
        return c.json(UserIDSchema.parse({userid: userid}));
      }
      else {
        return c.json({userid: null})
      }
    })