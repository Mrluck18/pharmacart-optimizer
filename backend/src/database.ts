import os from 'node:os';
import { connect, disconnect } from 'mongoose';

/**
 * Connette a MongoDB; se il server non risponde entro `timeoutMs` la promessa viene rifiutata.
 *
 * `runtimeAdapters` è un ripiego per un difetto del driver 7.6 (NODE-7832): dentro Jest non
 * riesce a costruire i metadati del client e il server rifiuta la connessione.
 * Si può togliere quando il driver lo corregge.
 */
export const connectDatabase = async (uri: string, timeoutMs = 5000): Promise<void> => {
  await connect(uri, { serverSelectionTimeoutMS: timeoutMs, runtimeAdapters: { os } });
};

export const disconnectDatabase = async (): Promise<void> => {
  await disconnect();
};
