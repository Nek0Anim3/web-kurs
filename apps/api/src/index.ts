import { serve } from '@hono/node-server';
import { env } from './env';
import { buildApp } from './app';
import { AuthService } from './services/auth.service';
import { ItemService } from './services/items.service';
import { EmailService } from './services/email.service';

//Dependency inj.. BUILD HERE!!!
const registerService = new AuthService();
const itemService = new ItemService();
const emailService = new EmailService();
const app = buildApp({ 
  registerService,
  itemService,
  emailService
 });

serve({ fetch: app.fetch, port: env.PORT, hostname: process.env.HOST ?? '127.0.0.1' }, (info) => {
  console.log(`API listening on http://localhost:${info.port}`);
});