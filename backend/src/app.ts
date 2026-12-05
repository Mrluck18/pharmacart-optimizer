import express, { type Express } from 'express';

/** Crea l'app Express. È una factory così ogni test ottiene un'istanza isolata. */
export const createApp = (): Express => {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  return app;
};
