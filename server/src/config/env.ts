import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  CORS_ORIGIN: z.string().default('*'),
  DB_PATH: z.string().default('./data/statepress.db'),
});

export const env = envSchema.parse(process.env);
