const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  role: { type: String, enum: ["buyer", "seller"] },
  walletBalance: { type: Number, default: 0 }
});

module.exports = mongoose.model("User", userSchema);
