import { hc } from 'hono/client';
import type { AppType } from '@webserver-kurs/api';

export const api = hc<AppType>('/');