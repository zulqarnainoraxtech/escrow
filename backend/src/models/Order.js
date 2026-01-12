const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    escrowId: { type: mongoose.Schema.Types.ObjectId, ref: "Escrow" },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: {
      type: String,
      enum: ["CREATED", "COMPLETED", "CANCELLED"],
      default: "CREATED"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
