import mongoose, { Schema, model, models } from "mongoose";
import crypto from "crypto";

const generatePreOrderNumber = () => {
  return "PRE-" + crypto.randomBytes(4).toString("hex").toUpperCase();
};

const PreOrderSchema = new Schema(
  {
    // The new bulletproof ID
    orderNumber: {
      type: String,
      unique: true,
      default: generatePreOrderNumber,
    },

    fullName: { type: String, required: true },
    email: { type: String, required: true }, // Required for marketing and communication
    status: {
      type: String,
      enum: ["Pending", "Notified", "Purchased"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

// Prevent Next.js from compiling the model multiple times
const PreOrder = models.PreOrder || model("PreOrder", PreOrderSchema);

export default PreOrder;
