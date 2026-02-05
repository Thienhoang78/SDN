import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      required: true
    },
    pricePerDay: {
      type: Number,
      required: true,
      min: 0
    },
    status: {
      type: String,
      enum: ["available", "booked", "maintenance"],
      default: "available"
    },
      owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Car", carSchema);
