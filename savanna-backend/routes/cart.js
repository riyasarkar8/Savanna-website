const express = require('express');
const router = express.Router();

let cart = []; 

router.get('/', (req, res) => {
  res.json(cart);
});

router.post('/add', (req, res) => {
  const { id, category, quantity = 1 } = req.body;

  if (!id || !category) return res.status(400).json({ error: 'Missing id or category' });
 
  const existing = cart.find(item => item.id === id && item.category === category);
  
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id, category, quantity });
  }
  res.json({ message: 'Item added to cart', cart });
});


router.post('/clear', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

module.exports = router;