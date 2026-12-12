const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single product details
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed Initial Products (Testing ke liye)
router.post('/seed', async (req, res) => {
  try {
    await Product.deleteMany({});
    const sampleProducts = [
      { name: 'Wireless Headphones', description: 'Noise cancelling over-ear bluetooth headphones.', price: 2999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
      { name: 'Smart Watch', description: 'Fitness smartwatch with AMOLED display and heart rate sensor.', price: 4499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
      { name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with blue tactile switches.', price: 1999, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' }
    ];
    await Product.insertMany(sampleProducts);
    res.json({ message: 'Sample products added!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;