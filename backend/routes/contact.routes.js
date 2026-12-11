const express = require('express');
const contactController = require('../controllers/contact.controller');
const { requireAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', contactController.submitMessage);
router.get('/', requireAdmin, contactController.getAllMessages);
router.patch('/:id', requireAdmin, contactController.updateMessageStatus);
router.delete('/:id', requireAdmin, contactController.deleteMessage);

module.exports = router;
