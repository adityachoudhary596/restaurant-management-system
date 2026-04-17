const express = require("express");
const router = express.Router();
const Menu = require("../models/Menu");

// GET all menu items
router.get("/", async (req, res) => {
  try {
    const items = await Menu.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch menu" });
  }
});

module.exports = router;
