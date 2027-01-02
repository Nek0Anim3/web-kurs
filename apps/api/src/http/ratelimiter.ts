import { createMiddleware } from 'hono/factory';
import { getCookie } from 'hono/cookie';
import { ObjectId } from 'mongodb';
import { hashSession } from '../routes/auth.routes';
import type { AuthService } from '../services/auth.service';
type Vars = { Variables: { user: { id: string } } };

export function userRateLimit({ limit, windowMs }: { limit: number; windowMs: number }) {
  const buckets = new Map<string, { count: number; resetAt: number }>();

  setInterval(() => {
    const now = Date.now();
    for (const [id, b] of buckets) if (b.resetAt <= now) buckets.delete(id);
  }, 60_000).unref();

  return createMiddleware<AuthVars>(async (c, next) => {
    const id = c.get('userid').toString();
    const now = Date.now();

    let b = buckets.get(id);
    if (!b || b.resetAt <= now) {
      b = { count: 0, resetAt: now + windowMs };
      buckets.set(id, b);
    }

    if (++b.count > limit) {
      c.header('Retry-After', String(Math.ceil((b.resetAt - now) / 1000)));
      return c.json({ code: 'rate_limited', message: 'Too many requests' }, 429);
    }
    await next();
  });
}

export type AuthVars = { Variables: { userid: ObjectId } };

export const requireAuth = (service: AuthService) =>
  createMiddleware<AuthVars>(async (c, next) => {
    const sessionId = getCookie(c, 'session_id');
    const userid = sessionId && (await service.getUserIDbyCookie(hashSession(sessionId)));
    if (!userid) return c.json({ success: false, error: 'Unauthorized' }, 401);

    c.set('userid', new ObjectId(userid));
    await next();
  });