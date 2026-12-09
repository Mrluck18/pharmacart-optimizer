import { describe, expect, it } from '@jest/globals';
import { loadConfig } from './config';

describe('loadConfig', () => {
  it('usa i valori di default quando le variabili mancano', () => {
    expect(loadConfig({})).toEqual({
      port: 3000,
      mongodbUri: 'mongodb://localhost:27017/pharmacart',
    });
  });

  it('legge porta e URI di MongoDB dall’ambiente', () => {
    const env = { PORT: '8080', MONGODB_URI: 'mongodb+srv://user:pw@cluster.example/pharmacart' };

    expect(loadConfig(env)).toEqual({
      port: 8080,
      mongodbUri: 'mongodb+srv://user:pw@cluster.example/pharmacart',
    });
  });

  it('rifiuta una porta non numerica', () => {
    expect(() => loadConfig({ PORT: 'abc' })).toThrow(/PORT/);
  });

  it('rifiuta una porta fuori intervallo o non intera', () => {
    expect(() => loadConfig({ PORT: '0' })).toThrow(/PORT/);
    expect(() => loadConfig({ PORT: '70000' })).toThrow(/PORT/);
    expect(() => loadConfig({ PORT: '80.5' })).toThrow(/PORT/);
  });

  it('rifiuta un URI che non è di MongoDB', () => {
    expect(() => loadConfig({ MONGODB_URI: 'http://localhost:27017' })).toThrow(/MONGODB_URI/);
  });
});
