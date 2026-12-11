const express = require('express');
const shopsController = require('../controllers/shops.controller');
const { requireAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', shopsController.getAllShops);
router.get('/:id', shopsController.getShopById);
router.post('/', requireAdmin, shopsController.createShop);
router.put('/:id', requireAdmin, shopsController.updateShop);
router.delete('/:id', requireAdmin, shopsController.deleteShop);

module.exports = router;
