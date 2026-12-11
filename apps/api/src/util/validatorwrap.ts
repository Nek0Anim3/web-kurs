import { zValidator } from '@hono/zod-validator';
import { ERROR_MAP } from '@webserver-kurs/contracts';
import type { ValidationTargets } from 'hono';
import {z} from 'zod'

//cz - custom zod, not Czech republic!
export const czValidator = <
  T extends z.ZodType,
  Target extends keyof ValidationTargets
>(
  target: Target,
  schema: T
) =>
  zValidator(target, schema, (result, c) => {
    if (!result.success) {
      const err = ERROR_MAP.VALIDATION_ERROR;
      return c.json(
        {
          success: false as const,
          code: 'VALIDATION_ERROR' as const,
          message: err.message,
        },
        err.status
      );
    }
  });
