import { type InferSchemaType, model, Schema } from 'mongoose';

const offerSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    pharmacyId: { type: Schema.Types.ObjectId, ref: 'Pharmacy', required: true },
    url: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    available: { type: Boolean, required: true },
    lastScrapedAt: { type: Date, required: true },
    lastVerifiedAt: { type: Date },
  },
  { timestamps: true },
);

// Un'unica offerta per coppia (prodotto, farmacia); serve anche a cercare per prodotto
offerSchema.index({ productId: 1, pharmacyId: 1 }, { unique: true });

export type OfferDocument = InferSchemaType<typeof offerSchema>;

export const OfferModel = model('Offer', offerSchema);
