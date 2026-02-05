import mongoose from "mongoose";

const contractSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booking",
      required: true
    },
    signedDate: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ["active", "expired", "cancelled"],
      default: "active"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Contract", contractSchema);
