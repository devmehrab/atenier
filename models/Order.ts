import mongoose, { Schema, model, models } from "mongoose";
import crypto from "crypto";

// Generates a string like: ATN-A1B2C3D4
const generateOrderNumber = () => {
  return "ATN-" + crypto.randomBytes(4).toString("hex").toUpperCase();
};

const OrderSchema = new Schema(
  {
    // The new bulletproof ID
    orderNumber: {
      type: String,
      unique: true,
      default: generateOrderNumber,
    },

    // Customer Info
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: false },

    // Shipping Details
    district: { type: String, required: true },
    thana: { type: String, required: true },
    address: { type: String, required: true },
    landmark: { type: String, required: false },

    // Financials & Verification
    trxId: { type: String, required: true, unique: true }, // unique prevents duplicate submissions
    quantity: { type: Number, required: true },
    itemTotal: { type: Number, required: true },
    shippingDeposit: { type: Number, required: true },
    codDue: { type: Number, required: true },
    grandTotal: { type: Number, required: true },

    // Fulfillment Status
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }, // Automatically adds createdAt and updatedAt
);

// Prevent Next.js from recompiling the model multiple times
const Order = models.Order || model("Order", OrderSchema);

export default Order;
