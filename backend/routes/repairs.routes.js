const express = require('express');
const repairsController = require('../controllers/repairs.controller');
const { requireAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', repairsController.getAllRepairs);
router.get('/:id', repairsController.getRepairById);
router.post('/', requireAdmin, repairsController.createRepair);
router.put('/:id', requireAdmin, repairsController.updateRepair);
router.delete('/:id', requireAdmin, repairsController.deleteRepair);

module.exports = router;
