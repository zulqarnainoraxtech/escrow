const mongoose = require("mongoose");

const escrowSchema = new mongoose.Schema(
  {
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    amount: Number,
    status: {
      type: String,
      enum: ["PENDING", "IN_ESCROW", "RELEASED", "REFUNDED"],
      default: "PENDING"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Escrow", escrowSchema);
