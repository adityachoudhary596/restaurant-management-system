const express = require('express');
const router = express.Router();
const MenuItem = require('../models/Menultem');
const Cart = require('../models/Cart');
// IMPORTANT: This matches your existing file name "Menultem.js" (with the typo)
// If your file is named "MenuItem.js" instead, change this line to:
// const MenuItem = require('../models/MenuItem');


// Get cart
router.get('/', async (req, res) => {
  try {
    let cart = await Cart.findOne().populate('items.menuItem');
    
    if (!cart) {
      cart = new Cart({ items: [] });
      await cart.save();
    }
    
    res.json(cart);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Error fetching cart', error: error.message });
  }
});

// Add item to cart
router.post('/add', async (req, res) => {
  try {
    const { itemId } = req.body;
    
    if (!itemId) {
      return res.status(400).json({ message: 'Item ID is required' });
    }

    const menuItem = await MenuItem.findById(itemId);
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    let cart = await Cart.findOne();
    
    if (!cart) {
      cart = new Cart({ items: [] });
    }

    // Check if item already exists in cart
    const existingItem = cart.items.find(
      item => item.menuItem.toString() === itemId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        menuItem: itemId,
        quantity: 1
      });
    }

    await cart.save();
    await cart.populate('items.menuItem');
    
    res.json({ message: 'Item added to cart', cart });
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ message: 'Error adding to cart', error: error.message });
  }
});

// Update quantity
router.put('/update', async (req, res) => {
  try {
    const { itemId, quantity } = req.body;
    
    if (!itemId || quantity === undefined) {
      return res.status(400).json({ message: 'Item ID and quantity are required' });
    }

    if (quantity < 0) {
      return res.status(400).json({ message: 'Quantity cannot be negative' });
    }

    let cart = await Cart.findOne();
    
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.menuItem.toString() === itemId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    if (quantity === 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    await cart.populate('items.menuItem');
    
    res.json({ message: 'Cart updated', cart });
  } catch (error) {
    console.error('Error updating cart:', error);
    res.status(500).json({ message: 'Error updating cart', error: error.message });
  }
});

// Remove item from cart
router.delete('/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;
    
    let cart = await Cart.findOne();
    
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter(
      item => item.menuItem.toString() !== itemId
    );

    await cart.save();
    await cart.populate('items.menuItem');
    
    res.json({ message: 'Item removed from cart', cart });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ message: 'Error removing from cart', error: error.message });
  }
});

// Clear cart
router.delete('/clear', async (req, res) => {
  try {
    let cart = await Cart.findOne();
    
    if (!cart) {
      cart = new Cart({ items: [] });
    } else {
      cart.items = [];
    }

    await cart.save();
    
    res.json({ message: 'Cart cleared', cart });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ message: 'Error clearing cart', error: error.message });
  }
});

module.exports = router;
