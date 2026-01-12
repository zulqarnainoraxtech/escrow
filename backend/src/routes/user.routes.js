const express = require("express");
const User = require("../models/User");
const router = express.Router();

// create user
router.post("/create", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// get all users
router.get("/", async (req, res) => {
  res.json(await User.find());
});

module.exports = router;
