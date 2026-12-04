import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
});

export interface Config {
  port: number;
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

  return { port: parsed.data.PORT };
};
