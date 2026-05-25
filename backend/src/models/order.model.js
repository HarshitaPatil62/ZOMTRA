import mongoose from "mongoose";

const lineSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["food", "fashion"] },
    refId: String,
    name: String,
    image: String,
    price: Number,
    qty: Number,
    meta: mongoose.Schema.Types.Mixed,
  },
  { _id: false },
);

const riderSchema = new mongoose.Schema(
  {
    name: String,
    rating: Number,
    phone: String,
    photo: String,
    vehicle: String,
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    type: { type: String, enum: ["food", "fashion", "mixed"] },
    status: {
      type: String,
      enum: ["confirmed", "preparing", "picked-up", "out-for-delivery", "delivered", "cancelled"],
      default: "confirmed",
    },
    placedAt: { type: Date, default: Date.now },
    eta: Date,
    total: Number,
    items: [lineSchema],
    rider: riderSchema,
    address: String,
    paymentMethod: { type: String, enum: ["razorpay", "upi", "card", "cod"] },
  },
  { timestamps: true },
);

export const Order = mongoose.model("Order", orderSchema);
