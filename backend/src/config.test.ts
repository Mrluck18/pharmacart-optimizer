import { describe, expect, it } from '@jest/globals';
import { loadConfig } from './config';

describe('loadConfig', () => {
  it('usa i valori di default quando le variabili mancano', () => {
    expect(loadConfig({})).toEqual({ port: 3000 });
  });

  it('legge la porta dall’ambiente', () => {
    expect(loadConfig({ PORT: '8080' })).toEqual({ port: 8080 });
  });

  it('rifiuta una porta non numerica', () => {
    expect(() => loadConfig({ PORT: 'abc' })).toThrow(/PORT/);
  });

  it('rifiuta una porta fuori intervallo o non intera', () => {
    expect(() => loadConfig({ PORT: '0' })).toThrow(/PORT/);
    expect(() => loadConfig({ PORT: '70000' })).toThrow(/PORT/);
    expect(() => loadConfig({ PORT: '80.5' })).toThrow(/PORT/);
  });
});
