const express = require('express');
const router = express.Router();
const productsControllers = require('../controllers/products');

router.get('/api/products', productsControllers.getProducts);

module.exports = router;
