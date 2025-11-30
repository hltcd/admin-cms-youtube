const express = require('express');
const router = express.Router();

const productsRoute = require('./products');
const categoriesRoute = require('./categories');

router.use(productsRoute);
router.use(categoriesRoute);

module.exports = router;
