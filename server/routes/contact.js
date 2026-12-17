import { Router } from 'express';
import Message from '../models/Message.js';
import rateLimit from '../middleware/rateLimit.js';

const router = Router();

// POST /api/contact – send a message to the team
router.post('/', rateLimit({ windowMs: 60_000, max: 3 }), async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email and message are required' });
    }

    const saved = await Message.create({ name, email, message });
    res.status(201).json({ message: 'Thanks! We will get back to you soon.', id: saved._id });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const first = Object.values(err.errors)[0];
      return res.status(400).json({ message: first?.message || 'Invalid input' });
    }
    res.status(500).json({ message: 'Something went wrong' });
  }
});

export default router;
