import { createApp } from './app';
import { loadConfig } from './config';

const start = (): void => {
  const config = loadConfig(process.env);
  const server = createApp().listen(config.port);

  server.once('listening', () => {
    console.log(`PharmaCart backend in ascolto su http://localhost:${config.port}`);
  });

  server.once('error', (error: Error) => {
    console.error(`Impossibile avviare il server: ${error.message}`);
    process.exit(1);
  });

  const stop = (): void => {
    server.close(() => process.exit(0));
  };

  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
};

try {
  start();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
