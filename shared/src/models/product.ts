import { type InferSchemaType, model, Schema } from 'mongoose';

/** EAN-8, UPC-A (12), EAN-13 o GTIN-14: solo cifre. */
const GTIN_PATTERN = /^(\d{8}|\d{12,14})$/;

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    ean: { type: String, required: true, trim: true, unique: true, match: GTIN_PATTERN },
    minsan: { type: String, trim: true },
    brand: { type: String, trim: true },
  },
  { timestamps: true },
);

productSchema.index({ name: 'text' }, { default_language: 'italian' });

export type ProductDocument = InferSchemaType<typeof productSchema>;

export const ProductModel = model('Product', productSchema);
