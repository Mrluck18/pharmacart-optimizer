import { describe, expect, it } from '@jest/globals';
import { Types } from 'mongoose';
import { OfferModel } from './offer';
import { invalidPaths } from './test-utils';

const valid = {
  productId: new Types.ObjectId(),
  pharmacyId: new Types.ObjectId(),
  url: 'https://redcare.example/p/whey',
  price: 36.9,
  available: true,
  lastScrapedAt: new Date('2026-10-28T03:00:00Z'),
};

const paths = (data: Record<string, unknown>) => invalidPaths(new OfferModel(data));

describe('OfferModel', () => {
  it('accetta un’offerta valida', async () => {
    expect(await paths(valid)).toEqual([]);
  });

  it('accetta un’offerta non disponibile', async () => {
    expect(await paths({ ...valid, available: false })).toEqual([]);
  });

  it('richiede i campi obbligatori', async () => {
    const missing = await paths({});

    expect(missing).toEqual([
      'available',
      'lastScrapedAt',
      'pharmacyId',
      'price',
      'productId',
      'url',
    ]);
  });

  it('rifiuta un prezzo negativo', async () => {
    expect(await paths({ ...valid, price: -0.01 })).toEqual(['price']);
  });

  it('dichiara l’unicità della coppia (prodotto, farmacia)', () => {
    const indexes = OfferModel.schema.indexes();
    const isPairIndex = ([fields, options]: (typeof indexes)[number]) =>
      fields.productId === 1 && fields.pharmacyId === 1 && options.unique;

    expect(indexes.some(isPairIndex)).toBe(true);
  });
});
