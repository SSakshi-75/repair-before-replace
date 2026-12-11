const ContactMessage = require('../models/ContactMessage');

async function submitMessage(req, res, next) {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const subject = String(req.body.subject || '').trim();
    const message = String(req.body.message || '').trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (fullName.length < 2 || !emailRegex.test(email) || subject.length < 3 || message.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Valid name, email, subject (min 3 chars), and message (min 10 chars) are required.'
      });
    }

    const saved = await ContactMessage.create({ fullName, email, subject, message });
    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

async function getAllMessages(req, res, next) {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
}

async function updateMessageStatus(req, res, next) {
  try {
    const status = req.body.status === 'read' ? 'read' : 'new';
    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Message not found.' });
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
}

async function deleteMessage(req, res, next) {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Message not found.' });
    }
    res.json({ success: true, message: 'Message deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  submitMessage,
  getAllMessages,
  updateMessageStatus,
  deleteMessage
};
