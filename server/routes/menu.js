const express = require('express');
const router = express.Router();
const MenuItem = require('../models/Menultem');

router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find({});
    console.log(`📦 Sending ${items.length} menu items`);
    res.json(items);  // ← This line is IMPORTANT
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Error', error: error.message });
  }
});

module.exports = router;