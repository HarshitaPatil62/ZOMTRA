import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, unique: true, required: true, uppercase: true },
    title: String,
    description: String,
    surface: { type: String, enum: ["food", "fashion", "both"], default: "both" },
    discountType: { type: String, enum: ["flat", "percent"], default: "percent" },
    discountValue: Number,
    minSubtotal: Number,
    maxDiscount: Number,
    expiresAt: Date,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Coupon = mongoose.model("Coupon", couponSchema);
