const express = require('express');
const categoriesController = require('../controllers/categories.controller');
const { requireAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', categoriesController.getAllCategories);
router.post('/', requireAdmin, categoriesController.createCategory);
router.delete('/:id', requireAdmin, categoriesController.deleteCategory);

module.exports = router;
