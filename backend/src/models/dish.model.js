import mongoose from "mongoose";

const dishSchema = new mongoose.Schema(
  {
    restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", index: true },
    name: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    oldPrice: Number,
    rating: { type: Number, default: 4.0 },
    ratingCount: { type: Number, default: 0 },
    category: {
      type: String,
      enum: ["pizza", "burger", "chinese", "north-indian", "drinks", "desserts"],
    },
    veg: Boolean,
    bestseller: Boolean,
    image: String,
  },
  { timestamps: true },
);

export const Dish = mongoose.model("Dish", dishSchema);
