import mongoose, { Schema, model, models } from "mongoose";

const StoreSettingsSchema = new Schema(
  {
    isPreOrder: { type: Boolean, default: true },
    currentPrice: { type: Number, default: 1250 },
    previousPrice: { type: Number, default: 1800 },
    stockAmount: { type: Number, default: 10 },
  },
  { timestamps: true },
);

// Prevent Next.js from compiling the model multiple times
const StoreSettings =
  models.StoreSettings || model("StoreSettings", StoreSettingsSchema);

export default StoreSettings;
