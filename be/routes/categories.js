const express = require('express');
const router = express.Router();
const categoriesControllers = require('../controllers/categories');

// Lấy danh sách categories
router.get('/api/categories', categoriesControllers.getCategories);

// Lấy chi tiết category theo id
router.get('/api/categories/:id', categoriesControllers.getCategoryById);

// Tạo mới category
router.post('/api/categories', categoriesControllers.createCategory);

// Cập nhật category
router.put('/api/categories/:id', categoriesControllers.updateCategory);

// Xoá category
router.delete('/api/categories/:id', categoriesControllers.deleteCategory);

module.exports = router;
