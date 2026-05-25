import mongoose from "mongoose";

const colorSchema = new mongoose.Schema({ name: String, hex: String }, { _id: false });

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    brand: String,
    audience: { type: String, enum: ["men", "women", "kids"] },
    category: {
      type: String,
      enum: ["t-shirts", "hoodies", "shoes", "jackets", "watches", "accessories"],
    },
    price: { type: Number, required: true },
    oldPrice: Number,
    rating: { type: Number, default: 4.0 },
    ratingCount: { type: Number, default: 0 },
    sizes: [String],
    colors: [colorSchema],
    images: [String],
    trending: Boolean,
    newArrival: Boolean,
    description: String,
    tags: [String],
    stock: { type: Number, default: 100 },
  },
  { timestamps: true },
);

productSchema.index({ name: "text", brand: "text", description: "text" });

export const Product = mongoose.model("Product", productSchema);
