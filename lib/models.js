import mongoose, { Schema } from 'mongoose';

const model = (name, schema) => mongoose.models[name] || mongoose.model(name, schema);

export const Admin = model('Admin', new Schema({ email: { type: String, unique: true, lowercase: true, trim: true }, password: String }, { timestamps: true }));

export const Category = model('Category', new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  order: { type: Number, default: 0 },
}, { timestamps: true }));

const productSchema = new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', index: true },
  brand: { type: String, default: '' },
  modelNo: { type: String, default: '' },
  shortDescription: { type: String, default: '' },
  description: { type: String, default: '' },
  images: [String],
  features: [String],
  models: [{ _id: false, name: String, details: String }],
  specifications: [{ _id: false, key: String, value: String }],
  brochureUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });
productSchema.index({ published: 1, order: 1, createdAt: -1 });
export const Product = model('Product', productSchema);

export const Enquiry = model('Enquiry', new Schema({
  name: String, email: String, phone: String, company: String, message: String,
  product: String, productSlug: String, read: { type: Boolean, default: false },
}, { timestamps: true }));

export const Settings = model('Settings', new Schema({
  key: { type: String, unique: true, default: 'site' },
  data: Schema.Types.Mixed,
}, { timestamps: true, minimize: false }));
