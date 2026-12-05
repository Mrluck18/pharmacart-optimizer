import { describe, expect, it } from '@jest/globals';
import request from 'supertest';
import { createApp } from './app';

describe('GET /api/health', () => {
  it('risponde 200 con lo stato del servizio', async () => {
    const response = await request(createApp()).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('non espone l’intestazione x-powered-by', async () => {
    const response = await request(createApp()).get('/api/health');

    expect(response.headers['x-powered-by']).toBeUndefined();
  });
});
