import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    slug: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    cuisines: [String],
    rating: { type: Number, default: 4.0 },
    ratingCount: { type: Number, default: 0 },
    deliveryMinutes: Number,
    costForTwo: Number,
    promoted: Boolean,
    offer: String,
    image: String,
    banner: String,
    city: String,
    area: String,
    pureVeg: Boolean,
    tags: [String],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Restaurant = mongoose.model("Restaurant", restaurantSchema);
