import { afterAll, beforeAll, describe, expect, it } from '@jest/globals';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { connection } from 'mongoose';
import { connectDatabase, disconnectDatabase } from './database';

describe('connessione al database', () => {
  let mongo: MongoMemoryServer;

  beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
  }, 120_000);

  afterAll(async () => {
    await mongo.stop();
  });

  it('si connette e si disconnette', async () => {
    await connectDatabase(mongo.getUri(), 20_000);
    expect(connection.readyState).toBe(1);

    await disconnectDatabase();
    expect(connection.readyState).toBe(0);
  }, 30_000);
  
  it('rifiuta la connessione se il server non è raggiungibile', async () => {
    await expect(connectDatabase('mongodb://127.0.0.1:1/test', 500)).rejects.toThrow();
  });
});
