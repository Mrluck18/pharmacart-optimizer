import { describe, expect, it } from '@jest/globals';
import { ProductModel } from './product';
import { invalidPaths } from './test-utils';

const valid = {
  name: 'Whey protein 900 g',
  ean: '8001234567890',
  minsan: '987654321',
  brand: 'Esempio',
};

const paths = (data: Record<string, unknown>) => invalidPaths(new ProductModel(data));

describe('ProductModel', () => {
  it('accetta un prodotto valido', async () => {
    expect(await paths(valid)).toEqual([]);
  });

  it('accetta un prodotto con i soli campi obbligatori', async () => {
    expect(await paths({ name: valid.name, ean: valid.ean })).toEqual([]);
  });

  it('richiede nome ed EAN', async () => {
    expect(await paths({})).toEqual(['ean', 'name']);
  });

  it('accetta EAN-8, EAN-13 e GTIN-14', async () => {
    for (const ean of ['12345678', '8001234567890', '12345678901234']) {
      expect(await paths({ ...valid, ean })).toEqual([]);
    }
  });

  it('rifiuta codici con lunghezza o caratteri non validi', async () => {
    for (const ean of ['123', '123456789', '123456789012345', 'ABC1234567890']) {
      expect(await paths({ ...valid, ean })).toEqual(['ean']);
    }
  });

  it('rimuove gli spazi ai bordi dell’EAN', () => {
    expect(new ProductModel({ ...valid, ean: ' 8001234567890 ' }).ean).toBe('8001234567890');
  });

  it('dichiara l’unicità dell’EAN', () => {
    const indexes = ProductModel.schema.indexes();

    expect(indexes.some(([fields, options]) => fields.ean === 1 && options.unique)).toBe(true);
  });

  it('dichiara un indice di testo italiano sul nome', () => {
    const textIndex = ProductModel.schema.indexes().find(([fields]) => fields.name === 'text');

    expect(textIndex?.[1].default_language).toBe('italian');
  });
});
