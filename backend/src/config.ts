import { z } from 'zod';

const DEFAULT_MONGODB_URI = 'mongodb://localhost:27017/pharmacart';

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  MONGODB_URI: z
    .string()
    .regex(/^mongodb(\+srv)?:\/\//, 'must start with mongodb:// or mongodb+srv://')
    .default(DEFAULT_MONGODB_URI),
});

export interface Config {
  port: number;
  mongodbUri: string;
}

/** Legge e valida la configurazione dalle variabili d'ambiente. */
export const loadConfig = (env: Readonly<Record<string, string | undefined>>): Config => {
  const parsed = envSchema.safeParse(env);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');

    throw new Error(`Configurazione non valida (${details})`);
  }

  return { port: parsed.data.PORT, mongodbUri: parsed.data.MONGODB_URI };
};
